"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<string, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.findTherapist': 'Find a Therapist',
    'nav.howItWorks': 'How it Works',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Log in',
    'nav.getStarted': 'Get Started',
    
    // Hero
    'hero.badge': 'Premium Care & Counseling',
    'hero.title': 'Your Safe Space For Mental Wellness',
    'hero.subtitle': 'Connect with trusted licensed therapists through secure online sessions. Begin your journey towards emotional balance and well-being today.',
    'hero.findTherapist': 'Find a Therapist',
    'hero.startJourney': 'Start Your Journey',

    // How It Works (home section)
    'how.title': 'How It Works',
    'how.subtitle': 'Simple steps to begin your journey to mental wellness.',
    'how.step1.title': '1. Create an Account',
    'how.step1.desc': 'Sign up securely and complete a brief onboarding questionnaire so we can understand your needs and goals.',
    'how.step2.title': '2. Find Your Match',
    'how.step2.desc': 'Browse our curated directory of licensed therapists, filter by specialty, and read patient reviews to find your ideal professional.',
    'how.step3.title': '3. Book a Session',
    'how.step3.desc': 'Select a convenient time slot and choose your preferred session format: Video, Voice, or encrypted Text Chat.',
    'how.step4.title': '4. Start Healing',
    'how.step4.desc': 'Join your secure, end-to-end encrypted session from anywhere and begin your journey to better mental health.',

    // How It Works (standalone page)
    'howPage.title': 'How Mental Health Works',
    'howPage.subtitle': 'Your path to mental wellness should be simple, transparent, and completely secure. Here is how our platform connects you with the care you deserve.',
    'howPage.cta': 'Ready to take the first step?',
    'howPage.ctaDesc': 'Join thousands of others who have found their safe space for wellness on our platform.',
    'howPage.getStarted': 'Get Started Today',
    'howPage.browse': 'Browse Therapists',
    'howPage.noCommit': 'No commitments',
    'howPage.hipaa': 'HIPAA Compliant',
    'howPage.vetted': 'Vetted Professionals',

    // Featured
    'featured.title': 'Meet Our Top Specialists',
    'featured.subtitle': 'Our platform features highly vetted, licensed professionals dedicated to providing exceptional care.',
    'featured.viewProfile': 'View Profile',
    'featured.viewAll': 'View All Therapists',

    // Footer
    'footer.description': 'Your safe, secure, and premium platform for mental health and teletherapy.',
    'footer.platform': 'Platform',
    'footer.company': 'Company',
    'footer.legal': 'Legal & Support',
    'footer.pricing': 'Pricing',
    'footer.faq': 'FAQ',
    'footer.about': 'About Us',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.blog': 'Blog',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.emergency': 'Emergency Support',
    'footer.rights': 'All rights reserved.',

    // Login
    'login.welcome': 'Welcome back',
    'login.or': 'Or',
    'login.startJourney': 'start your journey today',
    'login.email': 'Email address (or Username)',
    'login.password': 'Password',
    'login.remember': 'Remember me',
    'login.forgot': 'Forgot your password?',
    'login.signIn': 'Sign in',
    'login.signingIn': 'Signing in...',
    'login.error': 'Invalid credentials. Please try again.',

    // Register
    'register.join': 'Join Mental Health',
    'register.howRegister': 'How would you like to register today?',
    'register.patient': 'I am a Patient',
    'register.patientDesc': 'I am looking for a licensed therapist to start my mental wellness journey.',
    'register.continue': 'Continue',
    'register.therapist': 'I am a Therapist',
    'register.therapistDesc': 'I am a licensed professional looking to provide care on the platform.',
    'register.apply': 'Apply Now',
    'register.haveAccount': 'Already have an account?',
    'register.loginHere': 'Log in here',

    // Patient Registration
    'patientReg.title': 'Patient Registration',
    'patientReg.subtitle': 'Tell us a bit about yourself',
    'patientReg.firstName': 'First Name',
    'patientReg.lastName': 'Last Name',
    'patientReg.email': 'Email',
    'patientReg.username': 'Username',
    'patientReg.password': 'Password',
    'patientReg.age': 'Age',
    'patientReg.gender': 'Gender',
    'patientReg.goals': 'Therapy Goals',
    'patientReg.submit': 'Create Account',
    'patientReg.submitting': 'Creating...',
    'patientReg.back': 'Back',

    // Therapist Registration
    'therapistReg.title': 'Therapist Application',
    'therapistReg.subtitle': 'Join our network of licensed professionals',
    'therapistReg.firstName': 'First Name',
    'therapistReg.lastName': 'Last Name',
    'therapistReg.email': 'Email',
    'therapistReg.username': 'Username',
    'therapistReg.password': 'Password',
    'therapistReg.specialization': 'Specialization',
    'therapistReg.license': 'License Number',
    'therapistReg.experience': 'Years of Experience',
    'therapistReg.price': 'Session Price ($)',
    'therapistReg.bio': 'Professional Bio',
    'therapistReg.submit': 'Submit Application',
    'therapistReg.submitting': 'Submitting...',
    'therapistReg.back': 'Back',
    'therapistReg.success': 'Application Submitted!',
    'therapistReg.successDesc': 'Thank you for applying. Our team will review your credentials and notify you once approved.',

    // Therapists Directory
    'therapists.title': 'Find Your Perfect Match',
    'therapists.subtitle': 'Browse our directory of verified, licensed professionals ready to support your mental wellness journey.',
    'therapists.search': 'Search by name or specialization...',
    'therapists.filters': 'Filters',
    'therapists.yrsExp': 'yrs exp',
    'therapists.session': '/session',
    'therapists.book': 'Book Session',
    'therapists.viewProfile': 'View Profile',

    // Therapist Profile
    'profile.about': 'About Me',
    'profile.reviews': 'Patient Reviews',
    'profile.bookSession': 'Book a Session',
    'profile.sessionType': 'Session Type',
    'profile.selectDate': 'Select Date',
    'profile.selectTime': 'Select Time',
    'profile.continuePay': 'Continue to Payment',
    'profile.orderSummary': 'Order Summary',
    'profile.sessionDuration': 'Session (50 min)',
    'profile.platformFee': 'Platform Fee',
    'profile.total': 'Total',
    'profile.pay': 'Pay',
    'profile.processing': 'Processing...',
    'profile.backDetails': 'Back to details',
    'profile.confirmed': 'Booking Confirmed!',
    'profile.confirmedDesc': 'Your session is scheduled.',
    'profile.goToDashboard': 'Go to Dashboard',
    'profile.experience': 'Years Experience',
    'profile.perSession': 'per session',

    // Dashboard
    'dash.admin': 'Admin Portal',
    'dash.therapist': 'Therapist Portal',
    'dash.patient': 'Patient Portal',
    'dash.logout': 'Logout',
    'dash.pending': 'Pending Therapist Applications',
    'dash.noPending': 'No pending applications at the moment.',
    'dash.license': 'License:',
    'dash.experience': 'Experience:',
    'dash.years': 'years',
    'dash.approve': 'Approve',
    'dash.reject': 'Reject',
    'dash.upcoming': 'Upcoming Sessions',
    'dash.noSessions': 'You have no upcoming sessions.',
    'dash.bookTherapist': 'Book a Therapist',
    'dash.moodTracker': 'Mood Tracker',
    'dash.howFeeling': 'How are you feeling today?',
    'dash.notes': 'Recent Notes',
    'dash.noNotes': 'No notes added yet.',
    'dash.pendingApproval': 'Your Profile is Pending Approval',
    'dash.pendingDesc': 'You will be notified once an admin reviews your credentials. Until then, booking is disabled.',

    // Session Room
    'session.encrypted': 'Encrypted & Secure',
    'session.endSession': 'End Session',
    'session.chat': 'Session Chat',
    'session.chatNotice': 'Messages are end-to-end encrypted. They are not saved after the session ends.',
    'session.typeMsg': 'Type a message...',
    'session.send': 'Send',
    'session.you': 'You',
    'session.cameraFeed': 'Camera Feed',

    // Admin Dashboard
    'admin.title': 'Admin Control Center',
    'admin.subtitle': 'Manage payments and therapist applications',
    'admin.revenue': 'Total Revenue',
    'admin.pending': 'Pending Approvals',
    'admin.sessions': 'Active Sessions',
    'admin.refresh': 'Refresh Data',
    'admin.applications': 'Therapist Applications',
    'admin.paymentLogs': 'Payment Logs',
    'admin.search': 'Search applications...',
    'admin.id': 'ID',
    'admin.patient': 'Patient',
    'admin.date': 'Date',
    'admin.amount': 'Amount',
    'admin.status': 'Status',
    'admin.actions': 'Actions',
    'admin.therapist': 'Therapist',
    'admin.specialization': 'Specialization',
    'admin.license': 'License',
    'admin.approve': 'Approve',
    'admin.reject': 'Reject',
    'admin.allCaughtUp': 'All caught up!',
    'admin.noPending': 'No pending applications.',
  },

  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.findTherapist': 'ابحث عن معالج',
    'nav.howItWorks': 'كيف يعمل',
    'nav.dashboard': 'لوحة التحكم',
    'nav.login': 'تسجيل الدخول',
    'nav.getStarted': 'ابدأ الآن',
    
    // Hero
    'hero.badge': 'رعاية واستشارات ممتازة',
    'hero.title': 'مساحتك الآمنة للصحة النفسية',
    'hero.subtitle': 'تواصل مع معالجين مرخصين وموثوقين عبر جلسات آمنة عبر الإنترنت. ابدأ رحلتك نحو التوازن العاطفي والرفاهية اليوم.',
    'hero.findTherapist': 'ابحث عن معالج',
    'hero.startJourney': 'ابدأ رحلتك',

    // How It Works (home section)
    'how.title': 'كيف يعمل؟',
    'how.subtitle': 'خطوات بسيطة لبدء رحلتك نحو الصحة النفسية.',
    'how.step1.title': '١. إنشاء حساب',
    'how.step1.desc': 'سجل بأمان وأكمل استبيانًا موجزًا حتى نتمكن من فهم احتياجاتك وأهدافك.',
    'how.step2.title': '٢. ابحث عن معالجك',
    'how.step2.desc': 'تصفح دليلنا المنسق للمعالجين المرخصين، وقم بالتصفية حسب التخصص، واقرأ تقييمات المرضى.',
    'how.step3.title': '٣. حجز جلسة',
    'how.step3.desc': 'اختر وقتًا مناسبًا وشكل الجلسة المفضل لديك: فيديو أو صوت أو دردشة نصية مشفرة.',
    'how.step4.title': '٤. ابدأ التعافي',
    'how.step4.desc': 'انضم إلى جلستك الآمنة والمشفرة من أي مكان وابدأ رحلتك نحو صحة نفسية أفضل.',

    // How It Works (standalone page)
    'howPage.title': 'كيف تعمل منصة الصحة النفسية',
    'howPage.subtitle': 'يجب أن يكون طريقك نحو الصحة النفسية بسيطًا وشفافًا وآمنًا تمامًا. إليك كيف تربطك منصتنا بالرعاية التي تستحقها.',
    'howPage.cta': 'هل أنت مستعد لاتخاذ الخطوة الأولى؟',
    'howPage.ctaDesc': 'انضم إلى الآلاف الذين وجدوا مساحتهم الآمنة للصحة النفسية على منصتنا.',
    'howPage.getStarted': 'ابدأ اليوم',
    'howPage.browse': 'تصفح المعالجين',
    'howPage.noCommit': 'بدون التزامات',
    'howPage.hipaa': 'متوافق مع HIPAA',
    'howPage.vetted': 'متخصصون معتمدون',

    // Featured
    'featured.title': 'تعرف على أفضل المتخصصين لدينا',
    'featured.subtitle': 'تضم منصتنا محترفين مرخصين تم التحقق منهم بدقة لتوفير رعاية استثنائية.',
    'featured.viewProfile': 'عرض الملف الشخصي',
    'featured.viewAll': 'عرض جميع المعالجين',

    // Footer
    'footer.description': 'منصتك الآمنة والممتازة للصحة النفسية والعلاج عن بعد.',
    'footer.platform': 'المنصة',
    'footer.company': 'الشركة',
    'footer.legal': 'القانونية والدعم',
    'footer.pricing': 'الأسعار',
    'footer.faq': 'الأسئلة الشائعة',
    'footer.about': 'معلومات عنا',
    'footer.careers': 'الوظائف',
    'footer.contact': 'اتصل بنا',
    'footer.blog': 'المدونة',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.emergency': 'دعم الطوارئ',
    'footer.rights': 'جميع الحقوق محفوظة.',

    // Login
    'login.welcome': 'مرحبًا بعودتك',
    'login.or': 'أو',
    'login.startJourney': 'ابدأ رحلتك اليوم',
    'login.email': 'البريد الإلكتروني (أو اسم المستخدم)',
    'login.password': 'كلمة المرور',
    'login.remember': 'تذكرني',
    'login.forgot': 'نسيت كلمة المرور؟',
    'login.signIn': 'تسجيل الدخول',
    'login.signingIn': 'جاري تسجيل الدخول...',
    'login.error': 'بيانات الاعتماد غير صحيحة. حاول مرة أخرى.',

    // Register
    'register.join': 'انضم إلى الصحة النفسية',
    'register.howRegister': 'كيف تريد التسجيل اليوم؟',
    'register.patient': 'أنا مريض',
    'register.patientDesc': 'أبحث عن معالج مرخص لبدء رحلتي نحو الصحة النفسية.',
    'register.continue': 'متابعة',
    'register.therapist': 'أنا معالج',
    'register.therapistDesc': 'أنا متخصص مرخص أرغب في تقديم الرعاية عبر المنصة.',
    'register.apply': 'قدم الآن',
    'register.haveAccount': 'هل لديك حساب بالفعل؟',
    'register.loginHere': 'سجل دخولك هنا',

    // Patient Registration
    'patientReg.title': 'تسجيل مريض',
    'patientReg.subtitle': 'أخبرنا قليلاً عن نفسك',
    'patientReg.firstName': 'الاسم الأول',
    'patientReg.lastName': 'اسم العائلة',
    'patientReg.email': 'البريد الإلكتروني',
    'patientReg.username': 'اسم المستخدم',
    'patientReg.password': 'كلمة المرور',
    'patientReg.age': 'العمر',
    'patientReg.gender': 'الجنس',
    'patientReg.goals': 'أهداف العلاج',
    'patientReg.submit': 'إنشاء حساب',
    'patientReg.submitting': 'جاري الإنشاء...',
    'patientReg.back': 'رجوع',

    // Therapist Registration
    'therapistReg.title': 'طلب انضمام معالج',
    'therapistReg.subtitle': 'انضم إلى شبكتنا من المتخصصين المرخصين',
    'therapistReg.firstName': 'الاسم الأول',
    'therapistReg.lastName': 'اسم العائلة',
    'therapistReg.email': 'البريد الإلكتروني',
    'therapistReg.username': 'اسم المستخدم',
    'therapistReg.password': 'كلمة المرور',
    'therapistReg.specialization': 'التخصص',
    'therapistReg.license': 'رقم الترخيص',
    'therapistReg.experience': 'سنوات الخبرة',
    'therapistReg.price': 'سعر الجلسة ($)',
    'therapistReg.bio': 'نبذة مهنية',
    'therapistReg.submit': 'إرسال الطلب',
    'therapistReg.submitting': 'جاري الإرسال...',
    'therapistReg.back': 'رجوع',
    'therapistReg.success': 'تم إرسال الطلب!',
    'therapistReg.successDesc': 'شكرًا لتقديم طلبك. سيقوم فريقنا بمراجعة بياناتك وإخطارك بمجرد الموافقة.',

    // Therapists Directory
    'therapists.title': 'ابحث عن معالجك المثالي',
    'therapists.subtitle': 'تصفح دليلنا من المتخصصين المعتمدين والمرخصين المستعدين لدعم رحلتك نحو الصحة النفسية.',
    'therapists.search': 'ابحث بالاسم أو التخصص...',
    'therapists.filters': 'تصفية',
    'therapists.yrsExp': 'سنوات خبرة',
    'therapists.session': '/جلسة',
    'therapists.book': 'حجز جلسة',
    'therapists.viewProfile': 'عرض الملف',

    // Therapist Profile
    'profile.about': 'عني',
    'profile.reviews': 'تقييمات المرضى',
    'profile.bookSession': 'حجز جلسة',
    'profile.sessionType': 'نوع الجلسة',
    'profile.selectDate': 'اختر التاريخ',
    'profile.selectTime': 'اختر الوقت',
    'profile.continuePay': 'متابعة الدفع',
    'profile.orderSummary': 'ملخص الطلب',
    'profile.sessionDuration': 'جلسة (٥٠ دقيقة)',
    'profile.platformFee': 'رسوم المنصة',
    'profile.total': 'المجموع',
    'profile.pay': 'ادفع',
    'profile.processing': 'جاري المعالجة...',
    'profile.backDetails': 'العودة للتفاصيل',
    'profile.confirmed': 'تم تأكيد الحجز!',
    'profile.confirmedDesc': 'تم جدولة جلستك.',
    'profile.goToDashboard': 'الذهاب للوحة التحكم',
    'profile.experience': 'سنوات الخبرة',
    'profile.perSession': 'لكل جلسة',

    // Dashboard
    'dash.admin': 'بوابة المدير',
    'dash.therapist': 'بوابة المعالج',
    'dash.patient': 'بوابة المريض',
    'dash.logout': 'تسجيل الخروج',
    'dash.pending': 'طلبات المعالجين المعلقة',
    'dash.noPending': 'لا توجد طلبات معلقة حاليًا.',
    'dash.license': 'الترخيص:',
    'dash.experience': 'الخبرة:',
    'dash.years': 'سنوات',
    'dash.approve': 'موافقة',
    'dash.reject': 'رفض',
    'dash.upcoming': 'الجلسات القادمة',
    'dash.noSessions': 'ليس لديك جلسات قادمة.',
    'dash.bookTherapist': 'حجز معالج',
    'dash.moodTracker': 'متتبع المزاج',
    'dash.howFeeling': 'كيف تشعر اليوم؟',
    'dash.notes': 'الملاحظات الأخيرة',
    'dash.noNotes': 'لم تتم إضافة ملاحظات بعد.',
    'dash.pendingApproval': 'ملفك الشخصي قيد المراجعة',
    'dash.pendingDesc': 'سيتم إخطارك بمجرد مراجعة مدير لبياناتك. حتى ذلك الحين، الحجز معطل.',

    // Session Room
    'session.encrypted': 'مشفر وآمن',
    'session.endSession': 'إنهاء الجلسة',
    'session.chat': 'دردشة الجلسة',
    'session.chatNotice': 'الرسائل مشفرة من طرف إلى طرف. لا يتم حفظها بعد انتهاء الجلسة.',
    'session.typeMsg': 'اكتب رسالة...',
    'session.send': 'إرسال',
    'session.you': 'أنت',
    'session.cameraFeed': 'بث الكاميرا',

    // Admin Dashboard
    'admin.title': 'مركز التحكم للمدير',
    'admin.subtitle': 'إدارة المدفوعات وطلبات المعالجين',
    'admin.revenue': 'إجمالي الإيرادات',
    'admin.pending': 'الموافقات المعلقة',
    'admin.sessions': 'الجلسات النشطة',
    'admin.refresh': 'تحديث البيانات',
    'admin.applications': 'طلبات المعالجين',
    'admin.paymentLogs': 'سجلات المدفوعات',
    'admin.search': 'ابحث في الطلبات...',
    'admin.id': 'المعرف',
    'admin.patient': 'المريض',
    'admin.date': 'التاريخ',
    'admin.amount': 'المبلغ',
    'admin.status': 'الحالة',
    'admin.actions': 'الإجراءات',
    'admin.therapist': 'المعالج',
    'admin.specialization': 'التخصص',
    'admin.license': 'الترخيص',
    'admin.approve': 'موافقة',
    'admin.reject': 'رفض',
    'admin.allCaughtUp': 'كل شيء تمام!',
    'admin.noPending': 'لا توجد طلبات معلقة.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLanguageState(saved);
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = saved;
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
