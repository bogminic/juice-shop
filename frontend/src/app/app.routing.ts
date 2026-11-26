/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

/* eslint-disable @typescript-eslint/no-unused-vars */
import { TokenSalePage } from './token-sale/token-sale.page'
import { OAuthPage } from './oauth/oauth.page'
import { BasketPage } from './basket/basket.page'
import { TrackResultPage } from './track-result/track-result.page'
import { ContactPage } from './contact/contact.page'
import { RegisterPage } from './register/register.page'
import { ForgotPasswordPage } from './forgot-password/forgot-password.page'
import { SearchResultPage } from './search-result/search-result.page'
import { LoginPage } from './login/login.page'
import { AdministrationPage } from './administration/administration.page'
import { ChangePassword } from './change-password/change-password'
import { ComplaintPage } from './complaint/complaint.page'
import { RouterModule, type Routes, type UrlMatchResult, type UrlSegment } from '@angular/router'
import { TwoFactorAuthEnterPage } from './two-factor-auth-enter/two-factor-auth-enter.page'
import { ErrorPage } from './error-page/error-page.page'
import { PrivacySecurityPage } from './privacy-security/privacy-security.page'
import { TwoFactorAuth } from './two-factor-auth/two-factor-auth'
import { ManagePasskeys } from './manage-passkeys/manage-passkeys'
import { DataExport } from './data-export/data-export'
import { LastLoginIp } from './last-login-ip/last-login-ip'
import { PrivacyPolicy } from './privacy-policy/privacy-policy'
import { AddressCreatePage } from './address-create/address-create.page'
import { AddressSelectPage } from './address-select/address-select.page'
import { SavedAddressPage } from './saved-address/saved-address.page'
import { PaymentPage } from './payment/payment.page'
import { SavedPaymentMethodsPage } from './saved-payment-methods/saved-payment-methods.page'
import { AccountingPage } from './accounting/accounting.page'
import { OrderCompletionPage } from './order-completion/order-completion.page'
import { OrderSummaryPage } from './order-summary/order-summary.page'
import { WalletPage } from './wallet/wallet.page'
import { OrderHistoryPage } from './order-history/order-history.page'
import { DeliveryMethodPage } from './delivery-method/delivery-method.page'
import { PhotoWallPage } from './photo-wall/photo-wall.page'
import { DeluxeUserPage } from './deluxe-user/deluxe-user.page'
import { AccountingGuard, AdminGuard, LoginGuard } from './app.guard'
import { NFTUnlockPage } from './nft-unlock/nft-unlock.page'
import { ScoreBoardPage } from './score-board/score-board.page'
import { ChatbotPage } from './chatbot/chatbot.page'
import { ChatWelcomePage } from './chatbot/chat-welcome-page/chat-welcome-page'
import { ChatConversation } from './chatbot/chat-conversation/chat-conversation'

const loadFaucetModule = async () => {
  const module = await import('./faucet/faucet.module')
  return module.FaucetModule
}
const loadWeb3WalletModule = async () => {
  const module = await import('./wallet-web3/wallet-web3.module')
  return module.WalletWeb3Module
}

const loadWeb3SandboxModule = async () => {
  const module = await import('./web3-sandbox/web3-sandbox.module')
  return module.Web3SandboxModule
}

const loadCodingChallenge = async () => {
  const module = await import('./coding-challenge-page/coding-challenge-page.page')
  return module.CodingChallengePage
}

const loadRecycleComponent = async () => {
  const module = await import('./recycle/recycle.page')
  return module.RecyclePage
}

const loadAboutComponent = async () => {
  const module = await import('./about/about.page')
  return module.AboutPage
}

// vuln-code-snippet start adminSectionChallenge scoreBoardChallenge web3SandboxChallenge
const routes: Routes = [
  { // vuln-code-snippet neutral-line adminSectionChallenge
    path: 'administration', // vuln-code-snippet vuln-line adminSectionChallenge
    component: AdministrationPage, // vuln-code-snippet neutral-line adminSectionChallenge
    canActivate: [AdminGuard] // vuln-code-snippet neutral-line adminSectionChallenge
  }, // vuln-code-snippet neutral-line adminSectionChallenge
  {
    path: 'accounting',
    component: AccountingPage,
    canActivate: [AccountingGuard]
  },
  {
    path: 'about',
    loadComponent: async () => await loadAboutComponent()
  },
  {
    path: 'address/select',
    component: AddressSelectPage,
    canActivate: [LoginGuard]
  },
  {
    path: 'address/saved',
    component: SavedAddressPage,
    canActivate: [LoginGuard]
  },
  {
    path: 'address/create',
    component: AddressCreatePage,
    canActivate: [LoginGuard]
  },
  {
    path: 'address/edit/:addressId',
    component: AddressCreatePage,
    canActivate: [LoginGuard]
  },
  {
    path: 'delivery-method',
    component: DeliveryMethodPage
  },
  {
    path: 'deluxe-membership',
    component: DeluxeUserPage,
    canActivate: [LoginGuard]
  },
  {
    path: 'saved-payment-methods',
    component: SavedPaymentMethodsPage
  },
  {
    path: 'basket',
    component: BasketPage
  },
  {
    path: 'order-completion/:id',
    component: OrderCompletionPage
  },
  {
    path: 'contact',
    component: ContactPage
  },
  {
    path: 'photo-wall',
    component: PhotoWallPage
  },
  {
    path: 'complain',
    component: ComplaintPage
  },
  {
    path: 'order-summary',
    component: OrderSummaryPage
  },
  {
    path: 'order-history',
    component: OrderHistoryPage
  },
  {
    path: 'payment/:entity',
    component: PaymentPage
  },
  {
    path: 'wallet',
    component: WalletPage
  },
  {
    path: 'login',
    component: LoginPage
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordPage
  },
  {
    path: 'recycle',
    loadComponent: async () => await loadRecycleComponent()
  },
  {
    path: 'register',
    component: RegisterPage
  },
  {
    path: 'search',
    component: SearchResultPage
  },
  {
    path: 'hacking-instructor',
    component: SearchResultPage
  },
  { // vuln-code-snippet neutral-line scoreBoardChallenge
    path: 'score-board', // vuln-code-snippet vuln-line scoreBoardChallenge
    component: ScoreBoardPage // vuln-code-snippet neutral-line scoreBoardChallenge
  }, // vuln-code-snippet neutral-line scoreBoardChallenge
  {
    path: 'track-result',
    component: TrackResultPage
  },
  {
    path: 'track-result/new',
    component: TrackResultPage,
    data: {
      type: 'new'
    }
  },
  {
    path: '2fa/enter',
    component: TwoFactorAuthEnterPage
  },
  {
    path: 'privacy-security',
    component: PrivacySecurityPage,
    children: [
      {
        path: 'privacy-policy',
        component: PrivacyPolicy
      },
      {
        path: 'change-password',
        component: ChangePassword
      },
      {
        path: 'two-factor-authentication',
        component: TwoFactorAuth
      },
      {
        path: 'passkeys',
        component: ManagePasskeys,
        canActivate: [LoginGuard]
      },
      {
        path: 'data-export',
        component: DataExport
      },
      {
        path: 'last-login-ip',
        component: LastLoginIp
      }
    ]
  },
  {
    path: 'juicy-nft',
    component: NFTUnlockPage
  },
  {
    path: 'wallet-web3',
    loadChildren: async () => await loadWeb3WalletModule()
  },
  { // vuln-code-snippet neutral-line web3SandboxChallenge
    path: 'web3-sandbox', // vuln-code-snippet vuln-line web3SandboxChallenge
    loadChildren: async () => await loadWeb3SandboxModule() // vuln-code-snippet neutral-line web3SandboxChallenge
  }, // vuln-code-snippet neutral-line web3SandboxChallenge
  {
    path: 'chatbot',
    component: ChatbotPage,
    children: [
      { path: '', component: ChatWelcomePage },
      { path: 'conversation/:id', component: ChatConversation }
    ]
  },
  {
    path: 'bee-haven',
    loadChildren: async () => await loadFaucetModule()
  },
  // vuln-code-snippet start tokenSaleChallenge
  {
    matcher: oauthMatcher,
    data: { params: (window.location.href).substr(window.location.href.indexOf('#')) },
    component: OAuthPage
  },
  { // vuln-code-snippet neutral-line tokenSaleChallenge
    matcher: tokenMatcher, // vuln-code-snippet vuln-line tokenSaleChallenge
    component: TokenSalePage // vuln-code-snippet neutral-line tokenSaleChallenge
  }, // vuln-code-snippet neutral-line tokenSaleChallenge
  {
    path: 'coding-challenge/:challengeKey',
    loadComponent: async () => await loadCodingChallenge()
  },
  {
    path: '403',
    component: ErrorPage
  },
  {
    path: '**',
    component: SearchResultPage
  }
]
// vuln-code-snippet end adminSectionChallenge scoreBoardChallenge web3SandboxChallenge

export const Routing = RouterModule.forRoot(routes, { useHash: true })

export function oauthMatcher (url: UrlSegment[]): UrlMatchResult {
  if (url.length === 0) {
    return null as unknown as UrlMatchResult
  }
  const path = window.location.href
  if (path.includes('#access_token=')) {
    return ({ consumed: url })
  }

  return null as unknown as UrlMatchResult
}

export function tokenMatcher (url: UrlSegment[]): UrlMatchResult { // vuln-code-snippet neutral-line tokenSaleChallenge
  if (url.length === 0) { // vuln-code-snippet neutral-line tokenSaleChallenge
    return null as unknown as UrlMatchResult // vuln-code-snippet neutral-line tokenSaleChallenge
  } // vuln-code-snippet neutral-line tokenSaleChallenge
 // vuln-code-snippet neutral-line tokenSaleChallenge
  const path = url[0].toString() // vuln-code-snippet neutral-line tokenSaleChallenge

  if (path.match((token1(25, 184, 174, 179, 182, 186) + (36669).toString(36).toLowerCase() + token2(13, 144, 87, 152, 139, 144, 83, 138) + (10).toString(36).toLowerCase()))) { // vuln-code-snippet vuln-line tokenSaleChallenge
    return ({ consumed: url }) // vuln-code-snippet neutral-line tokenSaleChallenge
  } // vuln-code-snippet neutral-line tokenSaleChallenge
 // vuln-code-snippet neutral-line tokenSaleChallenge
  return null as unknown as UrlMatchResult // vuln-code-snippet neutral-line tokenSaleChallenge
} // vuln-code-snippet neutral-line tokenSaleChallenge

export function token1 (...args: number[]) { // vuln-code-snippet neutral-line tokenSaleChallenge
  const L = Array.prototype.slice.call(args) // vuln-code-snippet neutral-line tokenSaleChallenge
  const D = L.shift() // vuln-code-snippet neutral-line tokenSaleChallenge
  return L.reverse().map(function (C, A) { // vuln-code-snippet neutral-line tokenSaleChallenge
    return String.fromCharCode(C - D - 45 - A) // vuln-code-snippet neutral-line tokenSaleChallenge
  }).join('') // vuln-code-snippet neutral-line tokenSaleChallenge
} // vuln-code-snippet neutral-line tokenSaleChallenge

export function token2 (...args: number[]) { // vuln-code-snippet neutral-line tokenSaleChallenge
  const T = Array.prototype.slice.call(arguments) // vuln-code-snippet neutral-line tokenSaleChallenge
  const M = T.shift() // vuln-code-snippet neutral-line tokenSaleChallenge
  return T.reverse().map(function (m, H) { // vuln-code-snippet neutral-line tokenSaleChallenge
    return String.fromCharCode(m - M - 24 - H) // vuln-code-snippet neutral-line tokenSaleChallenge
  }).join('') // vuln-code-snippet neutral-line tokenSaleChallenge
} // vuln-code-snippet neutral-line tokenSaleChallenge
// vuln-code-snippet end tokenSaleChallenge
