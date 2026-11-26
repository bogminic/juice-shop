/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { PrivacySecurityPage } from './privacy-security.page'
import { RouterOutlet } from '@angular/router'

describe('PrivacySecurityPage', () => {
    let component: PrivacySecurityPage
    let fixture: ComponentFixture<PrivacySecurityPage>

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                RouterOutlet,
                PrivacySecurityPage
            ]
        }).compileComponents()
    })

    beforeEach(() => {
        fixture = TestBed.createComponent(PrivacySecurityPage)
        component = fixture.componentInstance
        fixture.detectChanges()
    })

    it('should compile', () => {
        expect(component).toBeTruthy()
    })
})
