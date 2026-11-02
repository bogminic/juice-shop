/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { ComplaintService } from '../Services/complaint.service'
import { UserService } from '../Services/user.service'
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field'
import { FileItem, FileUploadModule } from 'ng2-file-upload'
import { TranslateModule, TranslateService } from '@ngx-translate/core'
import { MatInputModule } from '@angular/material/input'
import { MatButtonModule } from '@angular/material/button'

import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { submit } from '@angular/forms/signals'
import { ComplaintComponent } from './complaint.component'
import { of, Subject, throwError } from 'rxjs'

import { provideHttpClientTesting } from '@angular/common/http/testing'
import { EventEmitter } from '@angular/core'
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'

describe('ComplaintComponent', () => {
    let component: ComplaintComponent
    let fixture: ComponentFixture<ComplaintComponent>
    let userService: any
    let complaintService: any
    let translateService

    beforeEach(async () => {
        userService = {
            whoAmI: vi.fn().mockName("UserService.whoAmI")
        }
        userService.whoAmI.mockReturnValue(of({}))
        complaintService = {
            save: vi.fn().mockName("ComplaintService.save")
        }
        complaintService.save.mockReturnValue(of({}))
        translateService = {
            get: vi.fn().mockName("TranslateService.get")
        }
        translateService.get.mockReturnValue(of({}))
        translateService.onLangChange = new EventEmitter()
        translateService.onTranslationChange = new EventEmitter()
        translateService.onFallbackLangChange = new EventEmitter()
        translateService.onDefaultLangChange = new EventEmitter()

        await TestBed.configureTestingModule({
            imports: [FileUploadModule,
                TranslateModule.forRoot(),
                MatCardModule,
                MatFormFieldModule,
                MatInputModule,
                MatButtonModule,
                ComplaintComponent],
            providers: [
                { provide: UserService, useValue: userService },
                { provide: ComplaintService, useValue: complaintService },
                { provide: TranslateService, useValue: translateService },
                provideHttpClient(withInterceptorsFromDi()),
                provideHttpClientTesting()
            ]
        })
            .compileComponents()
    })

    beforeEach(() => {
        fixture = TestBed.createComponent(ComplaintComponent)
        component = fixture.componentInstance
        fixture.detectChanges()
    })

    it('should create', () => {
        expect(component).toBeTruthy()
    })

    it('should have the customer field as disabled', () => {
        expect(component.complaintForm.customer().disabled()).toBe(true)
    })

    it('should be compulsory to provide a message', () => {
        component.complaintForm.message().value.set('')
        expect(component.complaintForm.message().invalid()).toBe(true)
        component.complaintForm.message().value.set('aa')
        expect(component.complaintForm.message().invalid()).toBe(false)
    })

    it('should have a message of maximum 4096 characters', () => {
        component.complaintForm.message().value.set('a'.repeat(4096 + 1))
        expect(component.complaintForm.message().invalid()).toBe(true)
        component.complaintForm.message().value.set('a')
        expect(component.complaintForm.message().invalid()).toBe(false)
    })

    it('should reset form by calling resetForm', () => {
        component.complaintForm.message().value.set('Message')
        component.resetForm()
        expect(component.complaintForm.message().dirty()).toBe(false)
        expect(component.complaintForm.message().touched()).toBe(false)
        expect(component.complaintModel().message).toBe('')
    })

    it('should miss complaint object if retrieving currently logged in user fails', () => {
        vi.spyOn(console, 'log').mockImplementation(() => {})
        userService.whoAmI.mockReturnValue(throwError('Error'))
        component.ngOnInit()
        expect(component.complaint()).toBeUndefined()
    })

    it('should hold the user email of the currently logged in user', () => {
        userService.whoAmI.mockReturnValue(of({ email: 'x@x.xx' }))
        component.ngOnInit()
        expect(component.userEmail()).toBe('x@x.xx')
    })

    it('should hold no email if current user is not logged in', () => {
        userService.whoAmI.mockReturnValue(of({}))
        component.ngOnInit()
        expect(component.userEmail()).toBeUndefined()
        expect(component.complaintForm.customer().value()).toBe('')
    })

    it('should display support message with #id and reset complaint form on saving complaint', async () => {
        complaintService.save.mockReturnValue(of({ id: 42 }))
        translateService.get.mockReturnValue(of('CUSTOMER_SUPPORT_COMPLAINT_REPLY'))
        component.complaintForm.message().value.set('a complaint')
        component.uploader.queue[0] = null as unknown as FileItem

        await component.save()

        expect(translateService.get).toHaveBeenCalledWith('CUSTOMER_SUPPORT_COMPLAINT_REPLY', { ref: 42 })
        expect(component.confirmation()).toBe('CUSTOMER_SUPPORT_COMPLAINT_REPLY')
        expect(component.complaintModel().message).toBe('')
    })

    it('should begin uploading file if it has been added on saving', () => {
        component.uploader.queue[0] = new FileItem(component.uploader, new File([''], 'file.pdf', { type: 'application/pdf' }), { url: '' })
        vi.spyOn(component.uploader.queue[0], 'upload')
        component.save()
        expect(component.uploader.queue[0].upload).toHaveBeenCalled()
    })

    it('should keep the submission pending until the complaint has been saved', async () => {
        const saveResult = new Subject<any>()
        complaintService.save.mockReturnValue(saveResult)
        component.uploader.queue.length = 0
        component.complaintForm.message().value.set('a complaint')

        let settled = false
        const submission = component.save().then(() => { settled = true })
        await Promise.resolve()
        expect(settled).toBe(false)

        saveResult.next({ id: 1 })
        saveResult.complete()
        await submission
        expect(settled).toBe(true)
    })

    it('should not save a complaint when no user has been loaded', async () => {
        userService.whoAmI.mockReturnValue(throwError('Error'))
        vi.spyOn(console, 'log').mockImplementation(() => { })
        component.ngOnInit()

        await component.saveComplaint()

        expect(complaintService.save).not.toHaveBeenCalled()
    })

    describe('file uploader callbacks', () => {
        it('should expose the upload error to the template when a file fails the upload filter', () => {
            expect(() => component.uploader.onWhenAddingFileFailed({} as any, { name: 'mimeType' } as any, undefined as any))
                .toThrow(/mimeType/)
            expect(component.fileUploadError()).toEqual({ name: 'mimeType' })
        })

        it('should clear the upload error after a file is successfully added', () => {
            component.fileUploadError.set({ name: 'mimeType' })
            component.uploader.onAfterAddingFile({} as any)
            expect(component.fileUploadError()).toBeUndefined()
        })

        it('should save the complaint and clear the upload queue once a file upload succeeds', () => {
            const saveSpy = vi.spyOn(component, 'saveComplaint').mockResolvedValue(undefined)
            const clearSpy = vi.spyOn(component.uploader, 'clearQueue')
            component.uploader.onSuccessItem({} as any, '', 200, {} as any)
            expect(saveSpy).toHaveBeenCalled()
            expect(clearSpy).toHaveBeenCalled()
        })
    })

    describe('saveComplaint translation fallback', () => {
        it('should use the translation id as confirmation when translation fails', async () => {
            complaintService.save.mockReturnValue(of({ id: 99 }))
            translateService.get.mockReturnValue(throwError(() => 'CUSTOMER_SUPPORT_COMPLAINT_REPLY'))
            component.complaint.set({})
            component.complaintForm.message().value.set('a complaint message')
            await component.saveComplaint()
            expect(component.confirmation()).toBe('CUSTOMER_SUPPORT_COMPLAINT_REPLY')
        })
    })

    describe('challenge-relevant client-side behaviour', () => {
        it('should only restrict the invoice file type through the client-side accept attribute', () => {
            const fileInput = (fixture.nativeElement as HTMLElement).querySelector('input#file')
            expect(fileInput?.getAttribute('accept')).toBe('.pdf,.zip')
        })

        it('should hand the exact message over to the complaint service without trimming or sanitizing', () => {
            complaintService.save.mockReturnValue(of({ id: 1 }))
            const rawMessage = "  <b2b:order>Frontend/Angular 'typosquatting'\n  "
            component.complaintForm.message().value.set(rawMessage)

            component.saveComplaint()

            expect(complaintService.save).toHaveBeenCalledWith(expect.objectContaining({ message: rawMessage }))
        })
    })

    describe('template rendering', () => {
        it('should render the complaint heading, message textarea, file input and submit button', () => {
            const compiled: HTMLElement = fixture.nativeElement
            expect(compiled.querySelector('h1')).toBeTruthy()
            expect(compiled.querySelector('textarea#complaintMessage')).toBeTruthy()
            expect(compiled.querySelector('input#file[type="file"]')).toBeTruthy()
            expect(compiled.querySelector('button#submitButton')).toBeTruthy()
        })

        it('should keep the submit button disabled while the message control is invalid', () => {
            const button = (fixture.nativeElement as HTMLElement).querySelector('button#submitButton') as HTMLButtonElement
            expect(button.disabled).toBe(true)
        })

        it('should render the customer mail address as a disabled input', () => {
            const customerInput = (fixture.nativeElement as HTMLElement).querySelector('input:not([type="file"])') as HTMLInputElement
            expect(customerInput).toBeTruthy()
            expect(customerInput.disabled).toBe(true)
        })

        it('should display the mail address of the logged in user in the customer field', () => {
            userService.whoAmI.mockReturnValue(of({ email: 'x@x.xx' }))
            component.ngOnInit()
            fixture.detectChanges()
            const customerInput = (fixture.nativeElement as HTMLElement).querySelector('input:not([type="file"])') as HTMLInputElement
            expect(customerInput.value).toBe('x@x.xx')
            expect(customerInput.disabled).toBe(true)
        })

        it('should cap the message length in the textarea', () => {
            const textarea = (fixture.nativeElement as HTMLElement).querySelector('textarea#complaintMessage') as HTMLTextAreaElement
            expect(textarea.getAttribute('maxlength')).toBe('4096')
        })

        it('should show the current message length in the counter', () => {
            component.complaintForm.message().value.set('abc')
            fixture.detectChanges()
            const counter = (fixture.nativeElement as HTMLElement).querySelector('#messageCounter output')
            expect(counter?.textContent).toBe('3')
        })

        it('should keep the submit button disabled while a file upload error is present', () => {
            component.complaintForm.message().value.set('a valid complaint')
            component.fileUploadError.set({ name: 'mimeType' })
            fixture.detectChanges()
            const button = (fixture.nativeElement as HTMLElement).querySelector('button#submitButton') as HTMLButtonElement
            expect(button.disabled).toBe(true)
        })

        it('should hide the confirmation message once the complaint has been edited again', () => {
            component.confirmation.set('Complaint received')
            fixture.detectChanges()

            const textarea = (fixture.nativeElement as HTMLElement).querySelector('textarea#complaintMessage') as HTMLTextAreaElement
            textarea.value = 'another complaint'
            textarea.dispatchEvent(new Event('input'))
            fixture.detectChanges()

            const confirmation = (fixture.nativeElement as HTMLElement).querySelector('p.confirmation')
            expect(component.complaintModel().message).toBe('another complaint')
            expect(component.isPristine()).toBe(false)
            expect(confirmation).toBeNull()
        })

        it('should submit the complaint when the form is submitted through the form root', async () => {
            complaintService.save.mockReturnValue(of({ id: 7 }))
            component.complaintForm.message().value.set('a complaint')
            fixture.detectChanges()

            const form = (fixture.nativeElement as HTMLElement).querySelector('form#complaint-form') as HTMLFormElement
            form.dispatchEvent(new Event('submit'))

            await vi.waitFor(() => expect(complaintService.save).toHaveBeenCalledWith(expect.objectContaining({ message: 'a complaint' })))
        })

        it('should not submit an empty complaint through the form root', async () => {
            const submitted = await submit(component.complaintForm)

            expect(submitted).toBe(false)
            expect(complaintService.save).not.toHaveBeenCalled()
        })

        it('should render the confirmation message when confirmation is set and the message is pristine', () => {
            component.confirmation.set('Complaint received')
            fixture.detectChanges()
            const confirmation = (fixture.nativeElement as HTMLElement).querySelector('p.confirmation') as HTMLElement
            expect(confirmation).toBeTruthy()
            expect(confirmation.textContent).toContain('Complaint received')
        })

        it('should render the invalid file-type error when the mimeType upload error is set', () => {
            component.fileUploadError.set({ name: 'mimeType' })
            fixture.detectChanges()
            expect((fixture.nativeElement as HTMLElement).querySelector('p.fileUploadError')).toBeTruthy()
        })
    })
})
