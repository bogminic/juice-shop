/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { Component, ChangeDetectionStrategy } from '@angular/core'
import { Address } from '../address/address'

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-address-select',
  templateUrl: './address-select.page.html',
  styleUrls: ['./address-select.page.scss'],
  imports: [Address]
})
export class AddressSelectPage {
  public readonly showNextButton = true
}
