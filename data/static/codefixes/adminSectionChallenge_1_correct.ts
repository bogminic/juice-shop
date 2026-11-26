const routes: Routes = [
  /* TODO: Externalize admin functions into separate application
           that is only accessible inside corporate network.
   */
  // {
  //   path: 'administration',
  //   component: AdministrationPage,
  //   canActivate: [AdminGuard]
  // },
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
  {
    path: 'score-board',
    component: ScoreBoardPage
  },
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
  {
    path: 'web3-sandbox',
    loadChildren: async () => await loadWeb3SandboxModule()
  },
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
   {
    matcher: oauthMatcher,
    data: { params: (window.location.href).substr(window.location.href.indexOf('#')) },
    component: OAuthPage
  },
  {
    matcher: tokenMatcher,
    component: TokenSalePage
  },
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