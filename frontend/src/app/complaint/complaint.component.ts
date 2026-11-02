/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { environment } from '../../environments/environment'
import { ComplaintService } from '../Services/complaint.service'
import { UserService } from '../Services/user.service'
import { Component, ElementRef, type OnInit, ViewChild, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core'
import { disabled, form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals'
import { FileUploader, FileUploadModule } from 'ng2-file-upload'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faBomb } from '@fortawesome/free-solid-svg-icons'
import { TranslateService, TranslateModule } from '@ngx-translate/core'
import { MatButtonModule } from '@angular/material/button'
import { MatInputModule } from '@angular/material/input'
import { MatFormFieldModule, MatLabel, MatHint, MatError } from '@angular/material/form-field'
import { firstValueFrom } from 'rxjs'

import { MatCardModule } from '@angular/material/card'

import { MatIconModule } from '@angular/material/icon'

library.add(faBomb)

interface Complaint {
  UserId?: number
  message?: string
}

interface FileUploadError {
  name: string
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-complaint',
  templateUrl: './complaint.component.html',
  styleUrls: ['./complaint.component.scss'],
  imports: [MatCardModule, TranslateModule, MatFormFieldModule, MatLabel, MatInputModule, FormRoot, FormField, MatHint, MatError, FileUploadModule, MatButtonModule, MatIconModule]
})
export class ComplaintComponent implements OnInit {
  private readonly userService = inject(UserService)
  private readonly complaintService = inject(ComplaintService)
  private readonly translate = inject(TranslateService)

  public readonly maxMessageLength = 4096

  private readonly initialModel = {
    customer: '',
    message: ''
  }

  public readonly complaintModel = signal({ ...this.initialModel })

  public readonly complaintForm = form(this.complaintModel, (s) => {
    disabled(s.customer)
    required(s.message)
    maxLength(s.message, this.maxMessageLength)
  }, {
    submission: {
      action: () => this.save()
    }
  })

  public readonly isPristine = computed(() => !this.complaintForm.message().dirty())

  @ViewChild('fileControl', { static: true }) fileControl!: ElementRef // For controlling the DOM Element for file input.
  public readonly fileUploadError = signal<FileUploadError | undefined>(undefined) // For controlling error handling related to file input.
  public readonly uploader: FileUploader = new FileUploader({
    url: environment.hostServer + '/file-upload',
    authToken: `Bearer ${localStorage.getItem('token')}`,
    allowedMimeType: ['application/pdf', 'application/xml', 'text/xml', 'application/zip', 'application/x-zip-compressed', 'multipart/x-zip', 'application/yaml', 'application/x-yaml', 'text/yaml', 'text/x-yaml'],
    maxFileSize: 100000
  })

  public readonly userEmail = signal<string | undefined>(undefined)
  public readonly complaint = signal<Complaint | undefined>(undefined)
  public readonly confirmation = signal<string | undefined>(undefined)

  ngOnInit (): void {
    this.initComplaint()
    this.uploader.onWhenAddingFileFailed = (item, filter) => {
      this.fileUploadError.set(filter)

      throw new Error(`Error due to : ${filter.name}`)
    }
    this.uploader.onAfterAddingFile = () => {
      this.fileUploadError.set(undefined)
    }
    this.uploader.onSuccessItem = () => {
      this.saveComplaint()
      this.uploader.clearQueue()
    }
  }

  initComplaint () {
    this.userService.whoAmI(['id', 'email']).subscribe({
      next: (user: any) => {
        this.complaint.set({ UserId: user.id })
        this.userEmail.set(user.email)
        this.complaintModel.update((model) => ({ ...model, customer: user.email ?? '' }))
      },
      error: (err) => {
        this.complaint.set(undefined)
        console.log(err)
      }
    })
  }

  async save (): Promise<void> {
    if (this.uploader.queue[0]) {
      this.uploader.queue[0].upload()
      this.fileControl.nativeElement.value = null
      return
    }
    await this.saveComplaint()
  }

  async saveComplaint (): Promise<void> {
    const complaint = this.complaint()
    if (!complaint) {
      return
    }
    try {
      const savedComplaint: any = await firstValueFrom(this.complaintService.save({ ...complaint, message: this.complaintModel().message }))
      this.initComplaint()
      this.resetForm()
      this.fileUploadError.set(undefined)
      await this.loadConfirmation(savedComplaint.id)
    } catch (error) {
      console.error(error)
    }
  }

  resetForm () {
    this.complaintForm.message().reset('')
    this.fileControl.nativeElement.value = null
  }

  private async loadConfirmation (complaintId: number): Promise<void> {
    try {
      this.confirmation.set(await firstValueFrom(this.translate.get('CUSTOMER_SUPPORT_COMPLAINT_REPLY', { ref: complaintId })))
    } catch (translationId) {
      this.confirmation.set(translationId as string)
    }
  }
}
