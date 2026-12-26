import { Language } from '../types';

export const LANGUAGE_META: Record<
  Language,
  { code: Language; label: string; nativeLabel: string; shortLabel: string; dir: 'ltr' }
> = {
  'en-GB': {
    code: 'en-GB',
    label: 'English',
    nativeLabel: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
  },
  hi: {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    shortLabel: 'हिं',
    dir: 'ltr',
  },
  gu: {
    code: 'gu',
    label: 'Gujarati',
    nativeLabel: 'ગુજરાતી',
    shortLabel: 'ગુ',
    dir: 'ltr',
  },
};

export interface Translations {
  brand: {
    name: string;
    subtitle: string;
    sanskritLine: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    servicesTitle: string;
    servicesDesc: string;
    bookingTitle: string;
    bookingDesc: string;
    contactTitle: string;
    contactDesc: string;
    adminTitle: string;
    adminDesc: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    reviews: string;
    faq: string;
    contact: string;
    admin: string;
    bookPuja: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookCta: string;
    exploreCta: string;
    trustYears: string;
    trustYearsLabel: string;
    trustFamilies: string;
    trustFamiliesLabel: string;
    trustLanguages: string;
    trustLanguagesLabel: string;
    imageCaption: string;
  };
  welcome: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: Array<{ title: string; text: string }>;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    learnMore: string;
    bookNow: string;
    viewAll: string;
    suggestedDakshina: string;
    duration: string;
    categories: {
      all: string;
      home: string;
      life_events: string;
      weddings: string;
      spiritual: string;
    };
  };
  serviceDetail: {
    backToServices: string;
    sacredSignificance: string;
    whatsIncluded: string;
    samagriGuidance: string;
    durationLabel: string;
    dakshinaLabel: string;
    depositLabel: string;
    languagesLabel: string;
    languagesValue: string;
    bookThisCeremony: string;
    whatsappEnquiry: string;
    otherServices: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    p1: string;
    p2: string;
    readMore: string;
    lineageTitle: string;
    lineageText: string;
    credentials: Array<{ title: string; value: string }>;
    philosophyTitle: string;
    philosophyQuote: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: Array<{ number: string; title: string; description: string }>;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    googleBadge: string;
    ratingText: string;
    basedOn: string;
    leaveReview: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectService: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    preferredDate: string;
    preferredTime: string;
    venueAddress: string;
    venueAddressPlaceholder: string;
    ceremonyLanguage: string;
    guestsCount: string;
    notes: string;
    notesPlaceholder: string;
    paymentTitle: string;
    paymentSubtitle: string;
    paymentCard: string;
    paymentCardDesc: string;
    paymentBank: string;
    paymentBankDesc: string;
    paymentCash: string;
    paymentCashDesc: string;
    summaryTitle: string;
    selectedCeremony: string;
    depositDueNow: string;
    estimatedTotal: string;
    secureNote: string;
    submitButton: string;
    validation: {
      serviceRequired: string;
      nameRequired: string;
      emailInvalid: string;
      phoneRequired: string;
      dateRequired: string;
      addressRequired: string;
    };
    confirmation: {
      eyebrow: string;
      title: string;
      message: string;
      referenceLabel: string;
      statusLabel: string;
      pendingStatus: string;
      summaryHeading: string;
      date: string;
      time: string;
      language: string;
      paymentMethod: string;
      nextStepsTitle: string;
      nextSteps: string[];
      whatsappConfirm: string;
      bookAnother: string;
      viewInAdmin: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sentSuccess: string;
    socialTitle: string;
    whatsappCta: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exportCsv: string;
    stats: {
      totalBookings: string;
      pending: string;
      confirmed: string;
      revenue: string;
    };
    tabs: {
      bookings: string;
      services: string;
      payments: string;
    };
    searchPlaceholder: string;
    filterAll: string;
    statusLabels: {
      pending: string;
      confirmed: string;
      completed: string;
      cancelled: string;
    };
    paymentStatusLabels: {
      paid_deposit: string;
      awaiting_transfer: string;
      due_on_day: string;
      paid_full: string;
    };
    table: {
      reference: string;
      devotee: string;
      ceremony: string;
      date: string;
      language: string;
      payment: string;
      status: string;
      actions: string;
    };
    emptyBookings: string;
    markConfirmed: string;
    markCompleted: string;
    markCancelled: string;
    deleteBooking: string;
    paymentSecurityNote: string;
    demoBanner: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    sacredServices: string;
    connect: string;
    copyright: string;
    blessing: string;
  };
  common: {
    loading: string;
    close: string;
    openMenu: string;
    closeMenu: string;
    whatsappFloat: string;
  };
}

export const translations: Record<Language, Translations> = {
  'en-GB': {
    brand: {
      name: 'Pandit Mayur Bhatt',
      subtitle: 'Vedic Priest & Hindu Ceremonies',
      sanskritLine: 'ॐ श्री गणेशाय नमः',
    },
    seo: {
      homeTitle: 'Pandit Mayur Bhatt — Authentic Vedic Priest & Hindu Ceremonies',
      homeDesc:
        'Book peaceful, authentic Hindu pujas, Vedic weddings, Griha Pravesh, Satyanarayan Katha, and samskaras with Pandit Mayur Bhatt in English, Hindi, and Gujarati.',
      aboutTitle: 'About Pandit Mayur Bhatt — Vedic Lineage & Experience',
      aboutDesc:
        'Learn about Pandit Mayur Bhatt, his Vedic training, spiritual philosophy, and dedication to performing clear, meaningful Hindu ceremonies across the UK.',
      servicesTitle: 'Puja & Ceremony Services — Pandit Mayur Bhatt',
      servicesDesc:
        'Explore traditional Hindu ceremonies including Ganesh Puja, Griha Pravesh, Vedic Weddings, Satyanarayan Katha, Namkaran, and Vastu Shanti.',
      bookingTitle: 'Book a Puja Online — Pandit Mayur Bhatt',
      bookingDesc:
        'Reserve your auspicious date with Pandit Mayur Bhatt. Choose your ceremony, preferred language (English, Hindi, or Gujarati), and secure payment option.',
      contactTitle: 'Contact & WhatsApp — Pandit Mayur Bhatt',
      contactDesc:
        'Reach Pandit Mayur Bhatt for muhurat guidance, puja enquiries, samagri lists, and wedding consultations via phone, email, or WhatsApp.',
      adminTitle: 'Admin Dashboard — Pandit Mayur Bhatt',
      adminDesc:
        'Manage puja bookings, ceremony statuses, devotee enquiries, and payment records for Pandit Mayur Bhatt.',
    },
    nav: {
      home: 'Home',
      about: 'About Pandit Ji',
      services: 'Puja Services',
      reviews: 'Reviews',
      faq: 'FAQs',
      contact: 'Contact',
      admin: 'Admin',
      bookPuja: 'Book a Puja',
      language: 'Language',
    },
    hero: {
      eyebrow: 'Shubh Aarambh · Authentic Vedic Traditions',
      title: 'Sacred Hindu Ceremonies, Performed with Grace & Understanding',
      subtitle:
        'Guiding families through life’s most auspicious moments—from Griha Pravesh and Satyanarayan Katha to traditional Vedic weddings—explained clearly in English, Hindi, and Gujarati.',
      bookCta: 'Book a Puja',
      exploreCta: 'Explore Services',
      trustYears: '15+',
      trustYearsLabel: 'Years of Vedic Service',
      trustFamilies: '1,200+',
      trustFamiliesLabel: 'Families Blessed',
      trustLanguages: '3 Languages',
      trustLanguagesLabel: 'English · हिन्दी · ગુજરાતી',
      imageCaption: 'Auspicious Kalash, Marigolds & Vedic Havan',
    },
    welcome: {
      eyebrow: 'Welcome & Dharma',
      title: 'Rooted in Scripture, Welcoming to Every Generation',
      description:
        'Every ritual carries timeless wisdom. Pandit Mayur Bhatt performs traditional Sanskrit chants alongside warm, accessible explanations so elders feel deeply honoured and younger generations feel truly connected.',
      pillars: [
        {
          title: 'Authentic Vedic Vidhi',
          text: 'Carefully observed mantras, sankalp, and rituals faithful to classical Hindu scriptures and family customs.',
        },
        {
          title: 'Clear Explanations',
          text: 'Every mantra and step is gently explained in English, Hindi, or Gujarati so guests participate with devotion.',
        },
        {
          title: 'Peaceful Preparation',
          text: 'Receive a complete samagri checklist, auspicious muhurat guidance, and calm support before your special day.',
        },
      ],
    },
    servicesSection: {
      eyebrow: 'Sacred Offerings',
      title: 'Puja & Ceremony Services',
      subtitle:
        'Thoughtfully conducted rituals for your home, family milestones, weddings, and spiritual wellbeing.',
      learnMore: 'Learn More',
      bookNow: 'Book Now',
      viewAll: 'View All Ceremonies',
      suggestedDakshina: 'Suggested Dakshina',
      duration: 'Duration',
      categories: {
        all: 'All Ceremonies',
        home: 'Home & Prosperity',
        life_events: 'Family Milestones',
        weddings: 'Vedic Weddings',
        spiritual: 'Peace & Havan',
      },
    },
    serviceDetail: {
      backToServices: 'Back to Puja Services',
      sacredSignificance: 'Sacred Significance',
      whatsIncluded: 'What the Ceremony Includes',
      samagriGuidance: 'Samagri & Preparation Guidance',
      durationLabel: 'Approximate Duration',
      dakshinaLabel: 'Suggested Dakshina',
      depositLabel: 'Booking Deposit',
      languagesLabel: 'Languages Offered',
      languagesValue: 'English, Hindi & Gujarati',
      bookThisCeremony: 'Book This Ceremony',
      whatsappEnquiry: 'Ask on WhatsApp',
      otherServices: 'Explore Other Ceremonies',
    },
    about: {
      eyebrow: 'About Pandit Ji',
      title: 'Meet Pandit Mayur Bhatt',
      lead: 'Trained in the classical Vedic tradition and dedicated to serving modern Hindu families with warmth, humility, and spiritual clarity.',
      p1: 'Raised in a devout Brahmin family with deep roots in Gujarat, Pandit Mayur Bhatt studied Vedic chanting, Karmakand, and Jyotish Shastra before dedicating his life to guiding communities through sacred samskaras and festivals.',
      p2: 'Over the past fifteen years, he has officiated more than a thousand ceremonies—including intimate home pujas, Griha Pravesh blessings, joyful Namkaran celebrations, and grand inter-generational Hindu weddings. Families appreciate his calm demeanour, punctuality, and ability to bridge tradition with clear modern understanding.',
      readMore: 'Read Full Biography',
      lineageTitle: 'Tradition & Spiritual Guidance',
      lineageText:
        'Whether your family follows Gujarati, North Indian, or mixed cultural customs, Pandit Ji tailors every ceremony respectfully to honour your elders while ensuring every guest feels welcomed.',
      credentials: [
        { title: 'Vedic Training', value: 'Shastri in Karmakand & Sanskrit' },
        { title: 'Experience', value: '15+ Years Officiating Ceremonies' },
        { title: 'Languages', value: 'English, Hindi & Gujarati' },
        { title: 'Location', value: 'London & Across the UK' },
      ],
      philosophyTitle: 'Guiding Philosophy',
      philosophyQuote:
        '“A puja is not merely a sequence of rituals—it is a peaceful pause where family, gratitude, and the Divine meet.”',
    },
    howItWorks: {
      eyebrow: 'Simple & Serene Process',
      title: 'How to Arrange Your Puja',
      steps: [
        {
          number: '01',
          title: 'Choose Your Ceremony',
          description: 'Select the puja or samskara you wish to arrange and request your preferred auspicious date.',
        },
        {
          number: '02',
          title: 'Muhurat & Samagri Guidance',
          description: 'Pandit Ji confirms the ideal timing, discusses family traditions, and shares a clear samagri checklist.',
        },
        {
          number: '03',
          title: 'Auspicious Ceremony Day',
          description: 'Gather peacefully with loved ones as every mantra and sacred step is performed with clarity and devotion.',
        },
      ],
    },
    reviews: {
      eyebrow: 'Devotee Reflections',
      title: 'Trusted by Families on Google',
      subtitle: 'Heartfelt words from families we have had the honour to serve.',
      googleBadge: 'Google Reviews',
      ratingText: '5.0',
      basedOn: 'Based on 120+ verified family reviews',
      leaveReview: 'Leave a Google Review',
    },
    faq: {
      eyebrow: 'Helpful Guidance',
      title: 'Frequently Asked Questions',
      subtitle: 'Clear answers to common questions about booking, samagri, languages, and dakshina.',
    },
    booking: {
      eyebrow: 'Online Reservation',
      title: 'Book a Puja or Ceremony',
      subtitle:
        'Share your preferred date and ceremony details. Pandit Ji will personally confirm your auspicious muhurat within 24 hours.',
      selectService: 'Select Ceremony',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g., Priya Patel',
      email: 'Email Address',
      emailPlaceholder: 'you@example.com',
      phone: 'Phone / WhatsApp Number',
      phonePlaceholder: '+44 7700 900123',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      venueAddress: 'Home or Venue Address',
      venueAddressPlaceholder: 'Street, City, Postcode',
      ceremonyLanguage: 'Preferred Ceremony Language',
      guestsCount: 'Approximate Number of Guests',
      notes: 'Family Traditions or Special Requests',
      notesPlaceholder: 'Let us know about elders, specific customs, or whether you need samagri assistance...',
      paymentTitle: 'Secure Payment Preference',
      paymentSubtitle: 'Transparent dakshina with a flexible deposit architecture ready for Stripe/card integration.',
      paymentCard: 'Secure Online Deposit (Card / Apple Pay)',
      paymentCardDesc: 'Reserve your date immediately with a refundable booking deposit. Balance due on the ceremony day.',
      paymentBank: 'UK Bank Transfer (BACS)',
      paymentBankDesc: 'Receive bank transfer details upon confirmation to complete your booking deposit securely.',
      paymentCash: 'Dakshina on Ceremony Day',
      paymentCashDesc: 'Pay respectfully in person following the completion of the ceremony.',
      summaryTitle: 'Booking Summary',
      selectedCeremony: 'Selected Ceremony',
      depositDueNow: 'Booking Deposit',
      estimatedTotal: 'Suggested Total Dakshina',
      secureNote: 'SSL-ready secure booking architecture. No card data is stored locally.',
      submitButton: 'Confirm Booking Request',
      validation: {
        serviceRequired: 'Please select a puja or ceremony.',
        nameRequired: 'Please enter your full name.',
        emailInvalid: 'Please enter a valid email address.',
        phoneRequired: 'Please enter a contact phone or WhatsApp number.',
        dateRequired: 'Please choose a preferred ceremony date.',
        addressRequired: 'Please provide the home or venue address.',
      },
      confirmation: {
        eyebrow: 'Shubham Bhavatu',
        title: 'Your Booking Request Has Been Received',
        message:
          'Thank you for reaching out to Pandit Mayur Bhatt. Your request is safely recorded and Pandit Ji will confirm your muhurat shortly.',
        referenceLabel: 'Booking Reference',
        statusLabel: 'Current Status',
        pendingStatus: 'Pending Confirmation',
        summaryHeading: 'Ceremony Summary',
        date: 'Date',
        time: 'Time',
        language: 'Language',
        paymentMethod: 'Payment Method',
        nextStepsTitle: 'What Happens Next',
        nextSteps: [
          'Pandit Mayur Bhatt reviews the date and checks auspicious muhurat timings.',
          'You will receive a confirmation email and WhatsApp message with the complete samagri checklist.',
          'Any payment deposit or final dakshina details are confirmed warmly ahead of the ceremony.',
        ],
        whatsappConfirm: 'Message on WhatsApp',
        bookAnother: 'Book Another Ceremony',
        viewInAdmin: 'View in Admin Dashboard',
      },
    },
    contact: {
      eyebrow: 'Connect & Enquire',
      title: 'Speak with Pandit Mayur Bhatt',
      subtitle:
        'For muhurat consultations, wedding enquiries, samagri questions, or urgent family ceremonies, please get in touch.',
      phoneLabel: 'Telephone',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      locationLabel: 'Service Area',
      locationValue: 'London, Harrow, Wembley, Leicester & Nationwide UK',
      hoursLabel: 'Consultation Hours',
      hoursValue: 'Monday – Sunday, 8:00 AM – 8:00 PM',
      formTitle: 'Send a Message',
      messageLabel: 'Your Enquiry',
      messagePlaceholder: 'Tell us about your ceremony, preferred date, or any questions you have...',
      sendButton: 'Send Enquiry',
      sentSuccess: 'Thank you. Your message has been received and Pandit Ji will respond soon.',
      socialTitle: 'Follow & Connect',
      whatsappCta: 'Chat on WhatsApp',
    },
    admin: {
      eyebrow: 'Administration Portal',
      title: 'Pandit Ji Admin Dashboard',
      subtitle: 'Manage online bookings, update ceremony statuses, review payments, and export records.',
      exportCsv: 'Export CSV',
      stats: {
        totalBookings: 'Total Bookings',
        pending: 'Pending Approval',
        confirmed: 'Confirmed Ceremonies',
        revenue: 'Deposit & Dakshina Value',
      },
      tabs: {
        bookings: 'Bookings',
        services: 'Puja Services',
        payments: 'Payments & Security',
      },
      searchPlaceholder: 'Search by name, reference, or ceremony...',
      filterAll: 'All Statuses',
      statusLabels: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled',
      },
      paymentStatusLabels: {
        paid_deposit: 'Deposit Paid',
        awaiting_transfer: 'Awaiting Transfer',
        due_on_day: 'Due on Day',
        paid_full: 'Paid in Full',
      },
      table: {
        reference: 'Reference',
        devotee: 'Devotee',
        ceremony: 'Ceremony',
        date: 'Date & Time',
        language: 'Language',
        payment: 'Payment',
        status: 'Status',
        actions: 'Actions',
      },
      emptyBookings: 'No bookings match your current filter.',
      markConfirmed: 'Confirm',
      markCompleted: 'Complete',
      markCancelled: 'Cancel',
      deleteBooking: 'Remove',
      paymentSecurityNote:
        'Ready for live Stripe / Square Checkout integration via serverless webhook endpoint (/api/webhooks/stripe).',
      demoBanner:
        'Local preview mode: bookings created in the form appear immediately here and persist in your browser.',
    },
    footer: {
      tagline:
        'Performing authentic Hindu ceremonies with warmth, devotion, and clear understanding across the UK.',
      quickLinks: 'Navigation',
      sacredServices: 'Popular Pujas',
      connect: 'Contact & Connect',
      copyright: '© 2026 Pandit Mayur Bhatt. All rights reserved.',
      blessing: 'शुभम् भवतु · May peace and auspiciousness bless your home.',
    },
    common: {
      loading: 'Loading…',
      close: 'Close',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      whatsappFloat: 'WhatsApp Pandit Ji',
    },
  },

  hi: {
    brand: {
      name: 'पंडित मयूर भट्ट',
      subtitle: 'वैदिक पुरोहित एवं हिंदू धार्मिक अनुष्ठान',
      sanskritLine: 'ॐ श्री गणेशाय नमः',
    },
    seo: {
      homeTitle: 'पंडित मयूर भट्ट — प्रामाणिक वैदिक पुरोहित एवं हिंदू पूजा सेवाएँ',
      homeDesc:
        'पंडित मयूर भट्ट द्वारा अंग्रेज़ी, हिन्दी और गुजराती में स्पष्ट व्याख्या सहित गृह प्रवेश, सत्यनारायण कथा, विवाह संस्कार और सभी वैदिक पूजाएँ बुक करें।',
      aboutTitle: 'पंडित मयूर भट्ट के बारे में — वैदिक परंपरा और अनुभव',
      aboutDesc:
        'पंडित मयूर भट्ट की वैदिक शिक्षा, परंपरा, और आधुनिक परिवारों के लिए सरल एवं श्रद्धापूर्ण अनुष्ठान कराने के अनुभव के बारे में जानें।',
      servicesTitle: 'पूजा एवं अनुष्ठान सेवाएँ — पंडित मयूर भट्ट',
      servicesDesc:
        'गणेश पूजा, गृह प्रवेश, वैदिक विवाह, सत्यनारायण कथा, नामकरण और वास्तु शांति सहित सभी पारंपरिक हिंदू अनुष्ठानों की जानकारी।',
      bookingTitle: 'ऑनलाइन पूजा बुक करें — पंडित मयूर भट्ट',
      bookingDesc:
        'अपने शुभ दिन के लिए पंडित मयूर भट्ट की ऑनलाइन बुकिंग करें। भाषा और सुरक्षित भुगतान विकल्प चुनें।',
      contactTitle: 'संपर्क और व्हाट्सएप — पंडित मयूर भट्ट',
      contactDesc:
        'शुभ मुहूर्त, सामग्री सूची, विवाह परामर्श और पूजा पूछताछ के लिए पंडित मयूर भट्ट से संपर्क करें।',
      adminTitle: 'एडमिन डैशबोर्ड — पंडित मयूर भट्ट',
      adminDesc: 'बुकिंग, अनुष्ठान स्थिति और भुगतान रिकॉर्ड प्रबंधित करें।',
    },
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'पंडित जी',
      services: 'पूजा सेवाएँ',
      reviews: 'समीक्षाएँ',
      faq: 'प्रश्नोत्तर',
      contact: 'संपर्क',
      admin: 'एडमिन',
      bookPuja: 'पूजा बुक करें',
      language: 'भाषा',
    },
    hero: {
      eyebrow: 'शुभ आरंभ · प्रामाणिक वैदिक परंपरा',
      title: 'श्रद्धा, सौम्यता और स्पष्ट समझ के साथ पावन हिंदू अनुष्ठान',
      subtitle:
        'गृह प्रवेश और सत्यनारायण कथा से लेकर पारंपरिक वैदिक विवाह तक—जीवन के हर शुभ अवसर को अंग्रेज़ी, हिन्दी और गुजराती में सरल व्याख्या के साथ सम्पन्न किया जाता है।',
      bookCta: 'पूजा बुक करें',
      exploreCta: 'सेवाएँ देखें',
      trustYears: '15+',
      trustYearsLabel: 'वर्षों का वैदिक अनुभव',
      trustFamilies: '1,200+',
      trustFamiliesLabel: 'संतुष्ट परिवार',
      trustLanguages: '3 भाषाएँ',
      trustLanguagesLabel: 'English · हिन्दी · ગુજરાતી',
      imageCaption: 'पावन कलश, गेंदे के पुष्प एवं वैदिक हवन',
    },
    welcome: {
      eyebrow: 'स्वागत एवं धर्म',
      title: 'शास्त्रों में निहित, हर पीढ़ी के लिए सहज और आत्मीय',
      description:
        'हर वैदिक मंत्र में कालातीत ज्ञान समाहित है। पंडित मयूर भट्ट पारंपरिक संस्कृत उच्चारण के साथ सरल भाषा में हर विधि का अर्थ समझाते हैं, ताकि बुज़ुर्गों को सम्मान और नई पीढ़ी को जुड़ाव का अनुभव हो।',
      pillars: [
        {
          title: 'प्रामाणिक वैदिक विधि',
          text: 'शास्त्रसम्मत मंत्रोच्चारण, संकल्प और आपकी पारिवारिक परंपराओं का पूर्ण सम्मान।',
        },
        {
          title: 'सरल और स्पष्ट व्याख्या',
          text: 'हर मंत्र और चरण को अंग्रेज़ी, हिन्दी या गुजराती में प्रेमपूर्वक समझाया जाता है।',
        },
        {
          title: 'शांत एवं सुव्यवस्थित तैयारी',
          text: 'अनुष्ठान से पूर्व संपूर्ण सामग्री सूची और शुभ मुहूर्त की स्पष्ट जानकारी।',
        },
      ],
    },
    servicesSection: {
      eyebrow: 'पावन अनुष्ठान',
      title: 'पूजा एवं संस्कार सेवाएँ',
      subtitle: 'आपके घर, परिवार के शुभ अवसरों, विवाह और मानसिक शांति के लिए श्रद्धापूर्वक सम्पन्न अनुष्ठान।',
      learnMore: 'अधिक जानें',
      bookNow: 'बुक करें',
      viewAll: 'सभी पूजाएँ देखें',
      suggestedDakshina: 'अनुमानित दक्षिणा',
      duration: 'अवधि',
      categories: {
        all: 'सभी अनुष्ठान',
        home: 'गृह एवं समृद्धि',
        life_events: 'पारिवारिक संस्कार',
        weddings: 'वैदिक विवाह',
        spiritual: 'शांति एवं हवन',
      },
    },
    serviceDetail: {
      backToServices: 'पूजा सेवाओं पर वापस जाएँ',
      sacredSignificance: 'धार्मिक एवं आध्यात्मिक महत्व',
      whatsIncluded: 'इस अनुष्ठान में शामिल विधियाँ',
      samagriGuidance: 'पूजन सामग्री एवं तैयारी मार्गदर्शन',
      durationLabel: 'अनुमानित समय',
      dakshinaLabel: 'अनुमानित दक्षिणा',
      depositLabel: 'बुकिंग अग्रिम राशि',
      languagesLabel: 'उपलब्ध भाषाएँ',
      languagesValue: 'अंग्रेज़ी, हिन्दी एवं गुजराती',
      bookThisCeremony: 'यह पूजा बुक करें',
      whatsappEnquiry: 'व्हाट्सएप पर पूछें',
      otherServices: 'अन्य पूजा सेवाएँ देखें',
    },
    about: {
      eyebrow: 'पंडित जी का परिचय',
      title: 'पंडित मयूर भट्ट से मिलें',
      lead: 'शास्त्रीय वैदिक परंपरा में प्रशिक्षित तथा आधुनिक परिवारों की आत्मीयता, विनम्रता और स्पष्टता के साथ सेवा के लिए समर्पित।',
      p1: 'गुजरात की एक धार्मिक ब्राह्मण परंपरा से आने वाले पंडित मयूर भट्ट ने वैदिक मंत्रोच्चार, कर्मकांड और ज्योतिष शास्त्र का अध्ययन किया और तब से वे परिवारों को शुभ संस्कारों और पर्वों का मार्गदर्शन कर रहे हैं।',
      p2: 'पिछले पंद्रह वर्षों में उन्होंने एक हज़ार से अधिक अनुष्ठान—गृह प्रवेश, सत्यनारायण पूजा, नामकरण संस्कार और पारंपरिक हिंदू विवाह—शांति और पूर्ण निष्ठा के साथ सम्पन्न कराए हैं।',
      readMore: 'पूरा परिचय पढ़ें',
      lineageTitle: 'परंपरा और मार्गदर्शन',
      lineageText:
        'चाहे आपका परिवार गुजराती, उत्तर भारतीय या मिली-जुली सांस्कृतिक परंपरा का पालन करता हो, पंडित जी हर विधि को आदरपूर्वक आपके अनुरूप सम्पन्न कराते हैं।',
      credentials: [
        { title: 'वैदिक शिक्षा', value: 'कर्मकांड एवं संस्कृत में शास्त्री' },
        { title: 'अनुभव', value: '15+ वर्षों का पूजन अनुभव' },
        { title: 'भाषाएँ', value: 'अंग्रेज़ी, हिन्दी एवं गुजराती' },
        { title: 'सेवा क्षेत्र', value: 'लंदन एवं सम्पूर्ण यूके' },
      ],
      philosophyTitle: 'आध्यात्मिक दृष्टिकोण',
      philosophyQuote: '“पूजा केवल एक विधि नहीं है—यह परिवार, कृतज्ञता और ईश्वर के मिलन का एक शांत अवसर है।”',
    },
    howItWorks: {
      eyebrow: 'सरल प्रक्रिया',
      title: 'पूजा की बुकिंग कैसे करें',
      steps: [
        {
          number: '01',
          title: 'अपना अनुष्ठान चुनें',
          description: 'आवश्यक पूजा या संस्कार का चयन करें और अपनी पसंदीदा शुभ तिथि भेजें।',
        },
        {
          number: '02',
          title: 'मुहूर्त एवं सामग्री मार्गदर्शन',
          description: 'पंडित जी शुभ समय की पुष्टि करेंगे और संपूर्ण सामग्री सूची साझा करेंगे।',
        },
        {
          number: '03',
          title: 'पावन अनुष्ठान दिवस',
          description: 'परिवारजनों के साथ शांति और श्रद्धा के साथ सभी वैदिक विधियों का आनंद लें।',
        },
      ],
    },
    reviews: {
      eyebrow: 'भक्तों के अनुभव',
      title: 'गूगल पर परिवारों का विश्वास',
      subtitle: 'जिन परिवारों की सेवा का सौभाग्य मिला, उनके स्नेहपूर्ण शब्द।',
      googleBadge: 'गूगल समीक्षाएँ',
      ratingText: '5.0',
      basedOn: '120+ परिवारों की समीक्षाओं पर आधारित',
      leaveReview: 'गूगल पर समीक्षा लिखें',
    },
    faq: {
      eyebrow: 'सहायक जानकारी',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      subtitle: 'बुकिंग, सामग्री, भाषा और दक्षिणा से संबंधित सामान्य प्रश्नों के स्पष्ट उत्तर।',
    },
    booking: {
      eyebrow: 'ऑनलाइन आरक्षण',
      title: 'पूजा या अनुष्ठान बुक करें',
      subtitle: 'अपनी शुभ तिथि और अनुष्ठान की जानकारी साझा करें। पंडित जी 24 घंटे के भीतर मुहूर्त की पुष्टि करेंगे।',
      selectService: 'अनुष्ठान चुनें',
      fullName: 'पूरा नाम',
      fullNamePlaceholder: 'उदाहरण: प्रिया पटेल',
      email: 'ईमेल पता',
      emailPlaceholder: 'you@example.com',
      phone: 'फ़ोन / व्हाट्सएप नंबर',
      phonePlaceholder: '+44 7700 900123',
      preferredDate: 'पसंदीदा तिथि',
      preferredTime: 'पसंदीदा समय',
      venueAddress: 'घर या स्थान का पता',
      venueAddressPlaceholder: 'पता, शहर, पोस्टकोड',
      ceremonyLanguage: 'अनुष्ठान की पसंदीदा भाषा',
      guestsCount: 'अनुमानित अतिथि संख्या',
      notes: 'पारिवारिक परंपराएँ या विशेष अनुरोध',
      notesPlaceholder: 'कृपया किसी विशेष विधि या सामग्री सहायता की आवश्यकता के बारे में बताएँ...',
      paymentTitle: 'सुरक्षित भुगतान विकल्प',
      paymentSubtitle: 'पारदर्शी दक्षिणा व्यवस्था एवं Stripe/कार्ड एकीकरण के लिए तैयार सुरक्षित भुगतान।',
      paymentCard: 'ऑनलाइन अग्रिम राशि (कार्ड / Apple Pay)',
      paymentCardDesc: 'अग्रिम राशि से अपनी तिथि तुरंत सुरक्षित करें। शेष राशि अनुष्ठान के दिन दें।',
      paymentBank: 'बैंक ट्रांसफर (UK BACS)',
      paymentBankDesc: 'पुष्टि के बाद सुरक्षित रूप से अग्रिम राशि भेजने हेतु बैंक विवरण प्राप्त करें।',
      paymentCash: 'अनुष्ठान दिवस पर दक्षिणा',
      paymentCashDesc: 'पूजा पूर्ण होने के पश्चात आदरपूर्वक प्रत्यक्ष दक्षिणा अर्पित करें।',
      summaryTitle: 'बुकिंग सारांश',
      selectedCeremony: 'चयनित अनुष्ठान',
      depositDueNow: 'बुकिंग अग्रिम राशि',
      estimatedTotal: 'अनुमानित कुल दक्षिणा',
      secureNote: 'SSL-सुरक्षित बुकिंग प्रणाली। कोई भी कार्ड डेटा स्थानीय रूप से सहेजा नहीं जाता।',
      submitButton: 'बुकिंग अनुरोध भेजें',
      validation: {
        serviceRequired: 'कृपया एक पूजा या अनुष्ठान चुनें।',
        nameRequired: 'कृपया अपना पूरा नाम लिखें।',
        emailInvalid: 'कृपया सही ईमेल पता दर्ज करें।',
        phoneRequired: 'कृपया संपर्क फ़ोन या व्हाट्सएप नंबर लिखें।',
        dateRequired: 'कृपया पसंदीदा तिथि चुनें।',
        addressRequired: 'कृपया घर या स्थान का पता लिखें।',
      },
      confirmation: {
        eyebrow: 'शुभम् भवतु',
        title: 'आपका बुकिंग अनुरोध प्राप्त हो गया है',
        message: 'पंडित मयूर भट्ट से संपर्क करने के लिए धन्यवाद। आपका अनुरोध सुरक्षित रूप से दर्ज कर लिया गया है।',
        referenceLabel: 'बुकिंग संदर्भ संख्या',
        statusLabel: 'वर्तमान स्थिति',
        pendingStatus: 'पुष्टि लंबित',
        summaryHeading: 'अनुष्ठान सारांश',
        date: 'तिथि',
        time: 'समय',
        language: 'भाषा',
        paymentMethod: 'भुगतान माध्यम',
        nextStepsTitle: 'आगे की प्रक्रिया',
        nextSteps: [
          'पंडित जी शुभ तिथि और मुहूर्त की जाँच करेंगे।',
          'आपको ईमेल और व्हाट्सएप पर पुष्टि तथा सामग्री सूची भेजी जाएगी।',
          'अग्रिम राशि या दक्षिणा का विवरण प्रेमपूर्वक साझा किया जाएगा।',
        ],
        whatsappConfirm: 'व्हाट्सएप पर संदेश भेजें',
        bookAnother: 'अन्य पूजा बुक करें',
        viewInAdmin: 'एडमिन डैशबोर्ड में देखें',
      },
    },
    contact: {
      eyebrow: 'संपर्क करें',
      title: 'पंडित मयूर भट्ट से बात करें',
      subtitle: 'मुहूर्त परामर्श, विवाह चर्चा, सामग्री सूची या पारिवारिक पूजा के लिए निस्संकोच संपर्क करें।',
      phoneLabel: 'दूरभाष',
      whatsappLabel: 'व्हाट्सएप',
      emailLabel: 'ईमेल',
      locationLabel: 'सेवा क्षेत्र',
      locationValue: 'लंदन, हैरो, वेम्बली, लेस्टर एवं सम्पूर्ण यूके',
      hoursLabel: 'परामर्श समय',
      hoursValue: 'सोमवार – रविवार, सुबह 8:00 – रात 8:00',
      formTitle: 'संदेश भेजें',
      messageLabel: 'आपका संदेश',
      messagePlaceholder: 'अपनी पूजा, तिथि या किसी भी प्रश्न के बारे में लिखें...',
      sendButton: 'संदेश भेजें',
      sentSuccess: 'धन्यवाद। आपका संदेश प्राप्त हो गया है, पंडित जी शीघ्र उत्तर देंगे।',
      socialTitle: 'सोशल मीडिया पर जुड़ें',
      whatsappCta: 'व्हाट्सएप पर चैट करें',
    },
    admin: {
      eyebrow: 'प्रशासन पोर्टल',
      title: 'पंडित जी एडमिन डैशबोर्ड',
      subtitle: 'ऑनलाइन बुकिंग देखें, अनुष्ठान की स्थिति अद्यतन करें और भुगतान रिकॉर्ड प्रबंधित करें।',
      exportCsv: 'CSV निर्यात करें',
      stats: {
        totalBookings: 'कुल बुकिंग',
        pending: 'लंबित पुष्टि',
        confirmed: 'पुष्ट अनुष्ठान',
        revenue: 'अग्रिम व दक्षिणा मूल्य',
      },
      tabs: {
        bookings: 'बुकिंग सूची',
        services: 'पूजा सेवाएँ',
        payments: 'भुगतान व सुरक्षा',
      },
      searchPlaceholder: 'नाम, संदर्भ संख्या या पूजा से खोजें...',
      filterAll: 'सभी स्थितियाँ',
      statusLabels: {
        pending: 'लंबित',
        confirmed: 'पुष्ट',
        completed: 'पूर्ण',
        cancelled: 'रद्द',
      },
      paymentStatusLabels: {
        paid_deposit: 'अग्रिम प्राप्त',
        awaiting_transfer: 'ट्रांसफर प्रतीक्षित',
        due_on_day: 'पूजा दिवस पर देय',
        paid_full: 'पूर्ण भुगतान',
      },
      table: {
        reference: 'संदर्भ',
        devotee: 'यजमान',
        ceremony: 'अनुष्ठान',
        date: 'तिथि व समय',
        language: 'भाषा',
        payment: 'भुगतान',
        status: 'स्थिति',
        actions: 'कार्यवाही',
      },
      emptyBookings: 'इस फ़िल्टर के अनुसार कोई बुकिंग नहीं मिली।',
      markConfirmed: 'पुष्ट करें',
      markCompleted: 'पूर्ण करें',
      markCancelled: 'रद्द करें',
      deleteBooking: 'हटाएँ',
      paymentSecurityNote: 'सर्वरलेस वेबहुक (/api/webhooks/stripe) के माध्यम से लाइव Stripe / Square एकीकरण हेतु तैयार।',
      demoBanner: 'स्थानीय पूर्वावलोकन मोड: फ़ॉर्म से की गई सभी बुकिंग तुरंत यहाँ दिखाई देंगी।',
    },
    footer: {
      tagline: 'पूरे यूके में श्रद्धा, सौम्यता और स्पष्ट समझ के साथ प्रामाणिक हिंदू अनुष्ठान सेवाएँ।',
      quickLinks: 'महत्वपूर्ण लिंक',
      sacredServices: 'प्रमुख पूजाएँ',
      connect: 'संपर्क एवं जुड़ें',
      copyright: '© 2026 पंडित मयूर भट्ट। सर्वाधिकार सुरक्षित।',
      blessing: 'शुभम् भवतु · आपके गृह में शांति और मंगल का वास हो।',
    },
    common: {
      loading: 'लोड हो रहा है…',
      close: 'बंद करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      whatsappFloat: 'व्हाट्सएप करें',
    },
  },

  gu: {
    brand: {
      name: 'પંડિત મયુર ભટ્ટ',
      subtitle: 'વૈદિક પુરોહિત અને હિન્દુ ધાર્મિક વિધિઓ',
      sanskritLine: 'ॐ શ્રી ગણેશાય નમઃ',
    },
    seo: {
      homeTitle: 'પંડિત મયુર ભટ્ટ — પ્રામાણિક વૈદિક પુરોહિત અને હિન્દુ પૂજા સેવાઓ',
      homeDesc:
        'પંડિત મયુર ભટ્ટ દ્વારા અંગ્રેજી, હિન્દી અને ગુજરાતીમાં સરળ સમજૂતી સાથે ગૃહ પ્રવેશ, સત્યનારાયણ કથા, વૈદિક લગ્ન અને તમામ પૂજા વિધિઓ બુક કરો.',
      aboutTitle: 'પંડિત મયુર ભટ્ટ વિશે — વૈદિક પરંપરા અને અનુભવ',
      aboutDesc:
        'પંડિત મયુર ભટ્ટની વૈદિક તાલીમ, આધ્યાત્મિક દ્રષ્ટિકોણ અને પરિવારજનોને શાંતિપૂર્ણ માર્ગદર્શન આપવાના અનુભવ વિશે જાણો.',
      servicesTitle: 'પૂજા અને વિધિ સેવાઓ — પંડિત મયુર ભટ્ટ',
      servicesDesc:
        'ગણેશ પૂજા, ગૃહ પ્રવેશ, વૈદિક લગ્ન, સત્યનારાયણ કથા, નામકરણ અને વાસ્તુ શાંતિ સહિતની તમામ પરંપરાગત વિધિઓ.',
      bookingTitle: 'ઓનલાઈન પૂજા બુક કરો — પંડિત મયુર ભટ્ટ',
      bookingDesc:
        'તમારા શુભ પ્રસંગ માટે પંડિત મયુર ભટ્ટની ઓનલાઈન બુકિંગ કરો. ભાષા અને સુરક્ષિત ચુકવણી વિકલ્પ પસંદ કરો.',
      contactTitle: 'સંપર્ક અને વોટ્સએપ — પંડિત મયુર ભટ્ટ',
      contactDesc:
        'શુભ મુહૂર્ત, પૂજા સામગ્રી યાદી અને લગ્ન વિધિ અંગે પંડિત મયુર ભટ્ટનો સંપર્ક કરો.',
      adminTitle: 'એડમિન ડેશબોર્ડ — પંડિત મયુર ભટ્ટ',
      adminDesc: 'ઓનલાઈન બુકિંગ, વિધિની સ્થિતિ અને ચુકવણીની વિગતો મેનેજ કરો.',
    },
    nav: {
      home: 'હોમ',
      about: 'પંડિત જી',
      services: 'પૂજા સેવાઓ',
      reviews: 'સમીક્ષાઓ',
      faq: 'પ્રશ્નોત્તરી',
      contact: 'સંપર્ક',
      admin: 'એડમિન',
      bookPuja: 'પૂજા બુક કરો',
      language: 'ભાષા',
    },
    hero: {
      eyebrow: 'શુભ આરંભ · પ્રામાણિક વૈદિક પરંપરા',
      title: 'શ્રદ્ધા, શાંતિ અને સ્પષ્ટ સમજણ સાથે પવિત્ર હિન્દુ વિધિઓ',
      subtitle:
        'ગૃહ પ્રવેશ અને સત્યનારાયણ કથાથી લઈને પરંપરાગત વૈદિક લગ્ન સુધી—જીવનના દરેક શુભ પ્રસંગને અંગ્રેજી, હિન્દી અને ગુજરાતીમાં સરળ સમજૂતી સાથે સંપન્ન કરવામાં આવે છે.',
      bookCta: 'પૂજા બુક કરો',
      exploreCta: 'સેવાઓ જુઓ',
      trustYears: '15+',
      trustYearsLabel: 'વર્ષોનો વૈદિક અનુભવ',
      trustFamilies: '1,200+',
      trustFamiliesLabel: 'આશીર્વાદિત પરિવારો',
      trustLanguages: '3 ભાષાઓ',
      trustLanguagesLabel: 'English · हिन्दी · ગુજરાતી',
      imageCaption: 'પવિત્ર કળશ, ગલગોટાના ફૂલો અને વૈદિક હવન',
    },
    welcome: {
      eyebrow: 'સ્વાગત અને ધર્મ',
      title: 'શાસ્ત્રો પર આધારિત, દરેક પેઢી માટે સરળ અને આત્મીય',
      description:
        'દરેક વૈદિક મંત્રમાં અમૂલ્ય જ્ઞાન રહેલું છે. પંડિત મયુર ભટ્ટ પરંપરાગત સંસ્કૃત મંત્રોચ્ચાર સાથે સરળ ભાષામાં દરેક વિધિનો અર્થ સમજાવે છે, જેથી વડીલોને આદર અને યુવા પેઢીને સાચો ભાવ અનુભવાય.',
      pillars: [
        {
          title: 'પ્રામાણિક વૈદિક વિધિ',
          text: 'શાસ્ત્રોક્ત મંત્રોચ્ચાર, સંકલ્પ અને આપની કૌટુંબિક પરંપરાઓનું પૂર્ણ સન્માન.',
        },
        {
          title: 'સ્પષ્ટ અને સરળ સમજૂતી',
          text: 'દરેક મંત્ર અને વિધિને અંગ્રેજી, હિન્દી અથવા ગુજરાતીમાં પ્રેમપૂર્વક સમજાવવામાં આવે છે.',
        },
        {
          title: 'શાંતિપૂર્ણ તૈયારી',
          text: 'પ્રસંગ પહેલાં સંપૂર્ણ સામગ્રીની યાદી અને શુભ મુહૂર્તનું સ્પષ્ટ માર્ગદર્શન.',
        },
      ],
    },
    servicesSection: {
      eyebrow: 'પવિત્ર સેવાઓ',
      title: 'પૂજા અને સંસ્કાર સેવાઓ',
      subtitle: 'આપના ઘર, પરિવારના શુભ પ્રસંગો, લગ્ન અને આધ્યાત્મિક શાંતિ માટે શ્રદ્ધાપૂર્વક કરાતી વિધિઓ.',
      learnMore: 'વધુ જાણો',
      bookNow: 'બુક કરો',
      viewAll: 'બધી પૂજાઓ જુઓ',
      suggestedDakshina: 'અંદાજિત દક્ષિણા',
      duration: 'સમયગાળો',
      categories: {
        all: 'બધી વિધિઓ',
        home: 'ગૃહ અને સમૃદ્ધિ',
        life_events: 'પારિવારિક સંસ્કાર',
        weddings: 'વૈદિક લગ્ન',
        spiritual: 'શાંતિ અને હવન',
      },
    },
    serviceDetail: {
      backToServices: 'પૂજા સેવાઓ પર પાછા જાઓ',
      sacredSignificance: 'ધાર્મિક અને આધ્યાત્મિક મહત્વ',
      whatsIncluded: 'આ વિધિમાં સમાવિષ્ટ બાબતો',
      samagriGuidance: 'પૂજા સામગ્રી અને તૈયારી માર્ગદર્શન',
      durationLabel: 'અંદાજિત સમય',
      dakshinaLabel: 'અંદાજિત દક્ષિણા',
      depositLabel: 'બુકિંગ ડિપોઝિટ',
      languagesLabel: 'ઉપલબ્ધ ભાષાઓ',
      languagesValue: 'અંગ્રેજી, હિન્દી અને ગુજરાતી',
      bookThisCeremony: 'આ પૂજા બુક કરો',
      whatsappEnquiry: 'વોટ્સએપ પર પૂછો',
      otherServices: 'અન્ય પૂજા સેવાઓ જુઓ',
    },
    about: {
      eyebrow: 'પંડિત જીનો પરિચય',
      title: 'પંડિત મયુર ભટ્ટને મળો',
      lead: 'શાસ્ત્રીય વૈદિક પરંપરામાં પ્રશિક્ષિત અને આધુનિક હિન્દુ પરિવારોની નમ્રતા, સ્નેહ અને સ્પષ્ટતા સાથે સેવા કરવા સમર્પિત.',
      p1: 'ગુજરાતના ધાર્મિક બ્રાહ્મણ પરિવારમાંથી આવતા પંડિત મયુર ભટ્ટે વૈદિક મંત્રોચ્ચાર, કર્મકાંડ અને જ્યોતિષ શાસ્ત્રનો અભ્યાસ કર્યો છે અને વર્ષોથી પરિવારોને શુભ સંસ્કારોમાં માર્ગદર્શન આપી રહ્યા છે.',
      p2: 'છેલ્લા પંદર વર્ષમાં તેમણે એક હજારથી વધુ વિધિઓ—ગૃહ પ્રવેશ, સત્યનારાયણ કથા, નામકરણ સંસ્કાર અને પરંપરાગત હિન્દુ લગ્ન—શાંતિ અને ભક્તિભાવથી સંપન્ન કરાવી છે.',
      readMore: 'સંપૂર્ણ પરિચય વાંચો',
      lineageTitle: 'પરંપરા અને માર્ગદર્શન',
      lineageText:
        'આપનો પરિવાર ગુજરાતી, ઉત્તર ભારતીય કે મિશ્ર સાંસ્કૃતિક પરંપરા અનુસરતો હોય, પંડિત જી દરેક વિધિને આદરપૂર્વક અનુકૂળ બનાવીને સંપન્ન કરાવે છે.',
      credentials: [
        { title: 'વૈદિક તાલીમ', value: 'કર્મકાંડ અને સંસ્કૃતમાં શાસ્ત્રી' },
        { title: 'અનુભવ', value: '15+ વર્ષનો પૂજન અનુભવ' },
        { title: 'ભાષાઓ', value: 'અંગ્રેજી, હિન્દી અને ગુજરાતી' },
        { title: 'સેવા વિસ્તાર', value: 'લંડન અને સમગ્ર યુકે' },
      ],
      philosophyTitle: 'આધ્યાત્મિક વિચારધારા',
      philosophyQuote: '“પૂજા માત્ર એક ક્રિયા નથી—તે પરિવાર, કૃતજ્ઞતા અને પરમાત્માના મિલનનો શાંત અવસર છે.”',
    },
    howItWorks: {
      eyebrow: 'સરળ પ્રક્રિયા',
      title: 'પૂજા બુક કરવાની રીત',
      steps: [
        {
          number: '01',
          title: 'આપની વિધિ પસંદ કરો',
          description: 'જરૂરી પૂજા અથવા સંસ્કાર પસંદ કરો અને આપની શુભ તારીખ જણાવો.',
        },
        {
          number: '02',
          title: 'મુહૂર્ત અને સામગ્રી માર્ગદર્શન',
          description: 'પંડિત જી શુભ મુહૂર્તની પુષ્ટિ કરશે અને સંપૂર્ણ સામગ્રીની યાદી મોકલશે.',
        },
        {
          number: '03',
          title: 'શુભ પૂજા દિવસ',
          description: 'પરિવારજનો સાથે શાંતિ અને શ્રદ્ધાપૂર્વક દરેક વૈદિક વિધિનો આનંદ માણો.',
        },
      ],
    },
    reviews: {
      eyebrow: 'ભક્તોના અભિપ્રાય',
      title: 'ગૂગલ પર પરિવારોનો વિશ્વાસ',
      subtitle: 'જે પરિવારોની સેવા કરવાનો લાભ મળ્યો તેમના સ્નેહપૂર્ણ શબ્દો.',
      googleBadge: 'ગૂગલ સમીક્ષાઓ',
      ratingText: '5.0',
      basedOn: '120+ પરિવારોની સમીક્ષાઓ પર આધારિત',
      leaveReview: 'ગૂગલ પર સમીક્ષા લખો',
    },
    faq: {
      eyebrow: 'ઉપયોગી માહિતી',
      title: 'વારંવાર પૂછાતા પ્રશ્નો',
      subtitle: 'બુકિંગ, સામગ્રી, ભાષા અને દક્ષિણા અંગેના સામાન્ય પ્રશ્નોના સ્પષ્ટ જવાબ.',
    },
    booking: {
      eyebrow: 'ઓનલાઈન આરક્ષણ',
      title: 'પૂજા અથવા વિધિ બુક કરો',
      subtitle: 'આપની શુભ તારીખ અને વિધિની વિગતો જણાવો. પંડિત જી 24 કલાકમાં મુહૂર્તની પુષ્ટિ કરશે.',
      selectService: 'વિધિ પસંદ કરો',
      fullName: 'પૂરું નામ',
      fullNamePlaceholder: 'દા.ત., પ્રિયા પટેલ',
      email: 'ઈમેલ સરનામું',
      emailPlaceholder: 'you@example.com',
      phone: 'ફોન / વોટ્સએપ નંબર',
      phonePlaceholder: '+44 7700 900123',
      preferredDate: 'પસંદગીની તારીખ',
      preferredTime: 'પસંદગીનો સમય',
      venueAddress: 'ઘર અથવા સ્થળનું સરનામું',
      venueAddressPlaceholder: 'સરનામું, શહેર, પોસ્ટકોડ',
      ceremonyLanguage: 'વિધિની પસંદગીની ભાષા',
      guestsCount: 'અંદાજિત મહેમાનોની સંખ્યા',
      notes: 'કૌટુંબિક પરંપરાઓ અથવા ખાસ વિનંતી',
      notesPlaceholder: 'કોઈ ખાસ વિધિ કે સામગ્રી સહાય અંગે અમને જણાવો...',
      paymentTitle: 'સુરક્ષિત ચુકવણી વિકલ્પ',
      paymentSubtitle: 'પારદર્શક દક્ષિણા વ્યવસ્થા અને Stripe/કાર્ડ એકીકરણ માટે તૈયાર સુરક્ષિત માળખું.',
      paymentCard: 'ઓનલાઈન ડિપોઝિટ (કાર્ડ / Apple Pay)',
      paymentCardDesc: 'ડિપોઝિટ સાથે તારીખ તરત સુરક્ષિત કરો. બાકી રકમ પૂજાના દિવસે આપો.',
      paymentBank: 'બેંક ટ્રાન્સફર (UK BACS)',
      paymentBankDesc: 'પુષ્ટિ બાદ સુરક્ષિત રીતે ડિપોઝિટ મોકલવા માટે બેંક વિગતો મેળવો.',
      paymentCash: 'પૂજાના દિવસે દક્ષિણા',
      paymentCashDesc: 'વિધિ સંપન્ન થયા બાદ આદરપૂર્વક રૂબરૂ દક્ષિણા અર્પણ કરો.',
      summaryTitle: 'બુકિંગ સારાંશ',
      selectedCeremony: 'પસંદ કરેલ વિધિ',
      depositDueNow: 'બુકિંગ ડિપોઝિટ',
      estimatedTotal: 'અંદાજિત કુલ દક્ષિણા',
      secureNote: 'SSL-સુરક્ષિત બુકિંગ સિસ્ટમ. કોઈ પણ કાર્ડ માહિતી સ્થાનિક રીતે સાચવવામાં આવતી નથી.',
      submitButton: 'બુકિંગ વિનંતી મોકલો',
      validation: {
        serviceRequired: 'કૃપા કરીને પૂજા અથવા વિધિ પસંદ કરો.',
        nameRequired: 'કૃપા કરીને આપનું પૂરું નામ લખો.',
        emailInvalid: 'કૃપા કરીને માન્ય ઈમેલ સરનામું દાખલ કરો.',
        phoneRequired: 'કૃપા કરીને સંપર્ક ફોન અથવા વોટ્સએપ નંબર લખો.',
        dateRequired: 'કૃપા કરીને પસંદગીની તારીખ પસંદ કરો.',
        addressRequired: 'કૃપા કરીને ઘર અથવા સ્થળનું સરનામું લખો.',
      },
      confirmation: {
        eyebrow: 'શુભમ્ ભવતુ',
        title: 'આપની બુકિંગ વિનંતી મળી ગઈ છે',
        message: 'પંડિત મયુર ભટ્ટનો સંપર્ક કરવા બદલ આભાર. આપની વિનંતી સુરક્ષિત રીતે નોંધાઈ ગઈ છે.',
        referenceLabel: 'બુકિંગ સંદર્ભ નંબર',
        statusLabel: 'હાલની સ્થિતિ',
        pendingStatus: 'પુષ્ટિ બાકી',
        summaryHeading: 'વિધિનો સારાંશ',
        date: 'તારીખ',
        time: 'સમય',
        language: 'ભાષા',
        paymentMethod: 'ચુકવણી રીત',
        nextStepsTitle: 'હવે આગળ શું થશે',
        nextSteps: [
          'પંડિત જી શુભ તારીખ અને મુહૂર્તના સમયની ચકાસણી કરશે.',
          'આપને ઈમેલ અને વોટ્સએપ પર પુષ્ટિ તથા સામગ્રી યાદી મોકલવામાં આવશે.',
          'ડિપોઝિટ અથવા દક્ષિણાની વિગતો પ્રેમપૂર્વક જણાવવામાં આવશે.',
        ],
        whatsappConfirm: 'વોટ્સએપ પર સંદેશ મોકલો',
        bookAnother: 'બીજી પૂજા બુક કરો',
        viewInAdmin: 'એડમિન ડેશબોર્ડમાં જુઓ',
      },
    },
    contact: {
      eyebrow: 'સંપર્ક કરો',
      title: 'પંડિત મયુર ભટ્ટ સાથે વાત કરો',
      subtitle: 'મુહૂર્ત માર્ગદર્શન, લગ્ન પૂછપરછ, સામગ્રી યાદી કે તાત્કાલિક વિધિ માટે અમારો સંપર્ક કરો.',
      phoneLabel: 'ફોન',
      whatsappLabel: 'વોટ્સએપ',
      emailLabel: 'ઈમેલ',
      locationLabel: 'સેવા વિસ્તાર',
      locationValue: 'લંડન, હેરો, વેમ્બલી, લેસ્ટર અને સમગ્ર યુકે',
      hoursLabel: 'સંપર્ક સમય',
      hoursValue: 'સોમવાર – રવિવાર, સવારે 8:00 – રાત્રે 8:00',
      formTitle: 'સંદેશ મોકલો',
      messageLabel: 'આપનો સંદેશ',
      messagePlaceholder: 'આપની પૂજા, તારીખ અથવા કોઈપણ પ્રશ્ન વિશે લખો...',
      sendButton: 'સંદેશ મોકલો',
      sentSuccess: 'આભાર. આપનો સંદેશ મળી ગયો છે, પંડિત જી ટૂંક સમયમાં જવાબ આપશે.',
      socialTitle: 'સોશિયલ મીડિયા પર જોડાઓ',
      whatsappCta: 'વોટ્સએપ પર ચેટ કરો',
    },
    admin: {
      eyebrow: 'વહીવટી પોર્ટલ',
      title: 'પંડિત જી એડમિન ડેશબોર્ડ',
      subtitle: 'ઓનલાઈન બુકિંગ જુઓ, વિધિની સ્થિતિ બદલો અને ચુકવણીના રેકોર્ડ મેનેજ કરો.',
      exportCsv: 'CSV નિકાસ કરો',
      stats: {
        totalBookings: 'કુલ બુકિંગ',
        pending: 'મંજૂરી બાકી',
        confirmed: 'પુષ્ટ થયેલ વિધિઓ',
        revenue: 'ડિપોઝિટ અને દક્ષિણા મૂલ્ય',
      },
      tabs: {
        bookings: 'બુકિંગ યાદી',
        services: 'પૂજા સેવાઓ',
        payments: 'ચુકવણી અને સુરક્ષા',
      },
      searchPlaceholder: 'નામ, સંદર્ભ નંબર કે વિધિથી શોધો...',
      filterAll: 'બધી સ્થિતિઓ',
      statusLabels: {
        pending: 'બાકી',
        confirmed: 'પુષ્ટ',
        completed: 'પૂર્ણ',
        cancelled: 'રદ',
      },
      paymentStatusLabels: {
        paid_deposit: 'ડિપોઝિટ મળી',
        awaiting_transfer: 'ટ્રાન્સફર બાકી',
        due_on_day: 'પૂજાના દિવસે બાકી',
        paid_full: 'પૂર્ણ ચુકવણી',
      },
      table: {
        reference: 'સંદર્ભ',
        devotee: 'યજમાન',
        ceremony: 'વિધિ',
        date: 'તારીખ અને સમય',
        language: 'ભાષા',
        payment: 'ચુકવણી',
        status: 'સ્થિતિ',
        actions: 'કાર્યવાહી',
      },
      emptyBookings: 'આ ફિલ્ટર મુજબ કોઈ બુકિંગ મળ્યું નથી.',
      markConfirmed: 'પુષ્ટ કરો',
      markCompleted: 'પૂર્ણ કરો',
      markCancelled: 'રદ કરો',
      deleteBooking: 'દૂર કરો',
      paymentSecurityNote: 'સર્વરલેસ વેબહુક (/api/webhooks/stripe) દ્વારા લાઈવ Stripe / Square એકીકરણ માટે તૈયાર.',
      demoBanner: 'સ્થાનિક પ્રીવ્યૂ મોડ: ફોર્મમાંથી કરેલ બુકિંગ તરત જ અહીં દેખાશે.',
    },
    footer: {
      tagline: 'સમગ્ર યુકેમાં શ્રદ્ધા, શાંતિ અને સ્પષ્ટ સમજણ સાથે પ્રામાણિક હિન્દુ વિધિ સેવાઓ.',
      quickLinks: 'મહત્વપૂર્ણ લિંક્સ',
      sacredServices: 'લોકપ્રિય પૂજાઓ',
      connect: 'સંપર્ક અને જોડાણ',
      copyright: '© 2026 પંડિત મયુર ભટ્ટ. સર્વાધિકાર સુરક્ષિત.',
      blessing: 'શુભમ્ ભવતુ · આપના ઘરમાં શાંતિ અને મંગળનો વાસ રહે.',
    },
    common: {
      loading: 'લોડ થઈ રહ્યું છે…',
      close: 'બંધ કરો',
      openMenu: 'મેનૂ ખોલો',
      closeMenu: 'મેનૂ બંધ કરો',
      whatsappFloat: 'વોટ્સએપ કરો',
    },
  },
};
