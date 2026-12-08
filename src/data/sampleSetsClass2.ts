import { SampleQuestionSet } from './sampleQuestionSetsTypes';

const CLASS_2_SAMPLE_SETS: Record<string, SampleQuestionSet[]> = {
  // =========================================================================
  // ১. আমার বাংলা বই (৫০ নম্বর · ১ ঘণ্টা · ৫ সেট · ৭ আইটেম)
  // =========================================================================
  'আমার বাংলা বই': [
    {
      setNumber: 1,
      setTitle: 'নমুনা প্রশ্ন সেট–১ (১ম প্রান্তিক মূল্যায়ন)',
      termLabel: '১ম প্রান্তিক',
      syllabusScope: 'পাঠ ১–১১: আমার পরিচয়, আমার বাড়ি আমার কাজ, ডালিমকুমার ও কঙ্কাবতী, সিংহ আর ইঁদুর, যুক্তবর্ণ শিখি, একুশের গান',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'এলোমেলো শব্দ সাজিয়ে বাক্য লেখ / শব্দের অর্থ লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শব্দার্থ লেখ: অহংকার, বিপদ', answer: 'অহংকার = দম্ভ / গর্ব; বিপদ = সংকট / আপদ।' },
            { label: 'খ)', prompt: 'সাজিয়ে লেখ: করে / কাজ / মিলেমিশে / সবাই।', answer: 'সবাই মিলেমিশে কাজ করে।' },
            { label: 'গ)', prompt: 'সাজিয়ে লেখ: বাগানে / নানা / ফুটেছে / ফুল / রঙের।', answer: 'বাগানে নানা রঙের ফুল ফুটেছে।' },
            { label: 'ঘ)', prompt: 'শব্দার্থ লেখ: খুশি, ঝলমল', answer: 'খুশি = আনন্দ; ঝলমল = চকচক করা।' },
            { label: 'ঙ)', prompt: 'সাজিয়ে লেখ: ভালোবাসি / দেশকে / আমরা / আমাদের।', answer: 'আমরা আমাদের দেশকে ভালোবাসি।' },
          ],
        },
        {
          sl: '২',
          title: 'যুক্তব্যঞ্জন ভেঙে দেখাও এবং একটি করে শব্দ তৈরি কর (১০টি)।',
          marksLabel: '১×১০=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'ক্ত, ঙ্ক, ঙ্গ, ন্দ, দ্দ', answer: 'ক্ত=ক+ত (শক্ত), ঙ্ক=ঙ+ক (শঙ্কা), ঙ্গ=ঙ+গ (মঙ্গল), ন্দ=ন+দ (সুন্দর), দ্দ=দ+দ (উদ্দেশ্য)' },
            { label: 'খ)', prompt: 'ঞ্চ, স্ত, ক্ষ, ন্ত, ম্প', answer: 'ঞ্চ=ঞ+চ (পঞ্চ), স্ত=স+ত (সস্তা), ক্ষ=ক+ষ (ক্ষমা), ন্ত=ন+ত (শান্ত), ম্প=ম+প (কম্পন)' },
          ],
        },
        {
          sl: '৩',
          title: 'নিচের প্রশ্নগুলোর উত্তর লেখ।',
          marksLabel: '২×৫=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'ইঁদুর কীভাবে সিংহকে বিপদ থেকে বাঁচিয়েছিল?', answer: 'শিকারির জাল দাঁত দিয়ে কেটে ইঁদুর সিংহকে বাঁচিয়েছিল।' },
            { label: 'খ)', prompt: 'কঙ্কাবতী ও ডালিমকুমারের গল্পে কে রাজকন্যাকে উদ্ধার করে?', answer: 'ডালিমকুমার সাহস ও বুদ্ধি দিয়ে কঙ্কাবতীকে উদ্ধার করে।' },
            { label: 'গ)', prompt: 'আমরা কখন আমার বাড়ির কাজে সাহায্য করি?', answer: 'পড়ালেখার পাশাপাশি প্রতিদিন মা-বাবার কাজে সাহায্য করি।' },
            { label: 'ঘ)', prompt: 'একুশে ফেব্রুয়ারি আমরা কী গান গাই?', answer: '‘আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি’ গানটি গাই।' },
            { label: 'ঙ)', prompt: 'সিংহ ইঁদুরকে কী কথা দিয়েছিল?', answer: 'ইঁদুরের বিপদে বা প্রয়োজনে সাহায্য করার কথা।' },
          ],
        },
        {
          sl: '৪',
          title: 'সঠিক উত্তর বাছাই করে বা খালি ঘরে শব্দ বসিয়ে বাক্য সম্পূর্ণ কর।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'ছোটো প্রাণীকেও কখনো ___ করতে নেই। (অবহেলা / আদর)', answer: 'অবহেলা' },
            { label: 'খ)', prompt: 'নিজের কাজ ___ করা ভালো।', answer: 'নিজে' },
            { label: 'গ)', prompt: 'ভাষা শহিদেরা ___ দিয়েছিলেন ১৯৫২ সালে।', answer: 'প্রাণ' },
            { label: 'ঘ)', prompt: 'বনের রাজা কে? (সিংহ / শিয়াল)', answer: 'সিংহ' },
            { label: 'ঙ)', prompt: 'সকালবেলা ___ ওঠে।', answer: 'সূর্য' },
          ],
        },
        {
          sl: '৫',
          title: 'কবি ও কবিতার নামসহ ‘একুশের গান’ অথবা ‘আয় দেখে যা নাচ’ ছড়ার ৬–৮ চরণ লেখ।',
          marksLabel: '২+২+৬=১০',
          marks: 10,
          items: [
            {
              label: 'ক)',
              prompt: 'ছড়া/কবিতার নাম, কবির/গীতিকারের নাম ও নির্ধারিত চরণ লেখ:',
              answer: 'একুশের গান — আবদুল গাফফার চৌধুরী\nআমার ভাইয়ের রক্তে রাঙানো\nএকুশে ফেব্রুয়ারি\nআমি কি ভুলিতে পারি।\nছেলেহারা শত মায়ের অশ্রু-গড়া এ ফেব্রুয়ারি,\nআমি কি ভুলিতে পারি\nআমার সোনার দেশের রক্তে রাঙানো একুশে ফেব্রুয়ারি\nআমি কি ভুলিতে পারি।',
            },
          ],
        },
        {
          sl: '৬',
          title: '‘আমার বাড়ি’ অথবা ‘আমার মা’ বিষয়ে ৫টি বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            {
              label: 'ক)',
              prompt: '৫টি বাক্য লেখ:',
              answer: '১) আমাদের বাড়িটি পরিষ্কার ও ছিমছাম।\n২) বাড়ির সামনে ছোটো একটি ফুলের বাগান আছে।\n৩) মা-বাবা, ভাই-বোন নিয়ে আমরা বাড়িতে থাকি।\n৪) আমি প্রতিদিন ঘর গুছাতে সাহায্য করি।\n৫) নিজের বাড়িকে আমার খুব ভালো লাগে।',
            },
          ],
        },
        {
          sl: '৭',
          title: 'বিরামচিহ্ন (দাঁড়ি ও প্রশ্নবোধক চিহ্ন) ব্যবহার করে বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'তোমার নাম কী', answer: 'তোমার নাম কী?' },
            { label: 'খ)', prompt: 'আমি দ্বিতীয় শ্রেণিতে পড়ি', answer: 'আমি দ্বিতীয় শ্রেণিতে পড়ি।' },
            { label: 'গ)', prompt: 'আজ বিদ্যালয় খোলা আছে কি', answer: 'আজ বিদ্যালয় খোলা আছে কি?' },
            { label: 'ঘ)', prompt: 'বাগানে সুন্দর ফুল ফুটেছে', answer: 'বাগানে সুন্দর ফুল ফুটেছে।' },
            { label: 'ঙ)', prompt: 'সিংহ ও ইঁদুর বন্ধু হলো', answer: 'সিংহ ও ইঁদুর বন্ধু হলো।' },
          ],
        },
      ],
    },
    {
      setNumber: 2,
      setTitle: 'নমুনা প্রশ্ন সেট–২ (২য় প্রান্তিক মূল্যায়ন)',
      termLabel: '২য় প্রান্তিক',
      syllabusScope: 'পাঠ ১২–২০: ফলাচিহ্ন, রেফ, কাজের আনন্দ, রাজুর আঁকা ছবি, গ্রাম ও শহর, প্রজাপতি, বিড়াল ছানা',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'শব্দের অর্থ লেখ / এলোমেলো শব্দ সাজিয়ে বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শব্দার্থ লেখ: ফুরফুর, আনন্দে', answer: 'ফুরফুর = হালকা বাতাস বওয়া; আনন্দে = খুশিতে।' },
            { label: 'খ)', prompt: 'সাজিয়ে লেখ: চড়ুই / বাসা / পাখি / বাঁধে।', answer: 'চড়ুই পাখি বাসা বাঁধে।' },
            { label: 'গ)', prompt: 'সাজিয়ে লেখ: ফুল / মধু / থেকে / মৌমাছি / আহরণ করে।', answer: 'মৌমাছি ফুল থেকে মধু আহরণ করে।' },
            { label: 'ঘ)', prompt: 'শব্দার্থ লেখ: কোলাহল, খাঁচা', answer: 'কোলাহল = শোরগোল; খাঁচা = পাখি রাখার ঘর।' },
            { label: 'ঙ)', prompt: 'সাজিয়ে লেখ: সুন্দর / ছবি / এঁকেছে / রাজু।', answer: 'রাজু সুন্দর ছবি এঁকেছে।' },
          ],
        },
        {
          sl: '২',
          title: 'যুক্তব্যঞ্জন ভেঙে দেখাও এবং একটি করে শব্দ তৈরি কর (১০টি)।',
          marksLabel: '১×১০=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'প্র, ব্য, র্ষ, স্প, ন্ন', answer: 'প্র=প+র-ফলা (প্রভাত), ব্য=ব+য-ফলা (ব্যস্ত), র্ষ=র-রেফ+ষ (বর্ষা), স্প=স+প (স্পষ্ট), ন্ন=ন+ন (অন্ন)' },
            { label: 'খ)', prompt: 'স্ব, ত্র, গ্র, ত্ম, শ্চ', answer: 'স্ব=স+ব-ফলা (স্বদেশ), ত্র=ত+র-ফলা (ছাত্র), গ্র=গ+র-ফলা (গ্রাম), ত্ম=ত+ম-ফলা (আত্মা), শ্চ=শ+চ (নিশ্চয়)' },
          ],
        },
        {
          sl: '৩',
          title: 'নিচের প্রশ্নগুলোর উত্তর লেখ।',
          marksLabel: '২×৫=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'মৌমাছি সারাদিন কোথা থেকে কী সংগ্রহ করে?', answer: 'মৌমাছি ফুলে ফুলে ঘুরে মধু সংগ্রহ করে।' },
            { label: 'খ)', prompt: 'পিপীলিকা কখন খাবারের সন্ধান করে?', answer: 'শীতের দিনের জন্য গ্রীষ্মকালে পিঁপড়া খাবার জমা করে।' },
            { label: 'গ)', prompt: 'রাজু ছবিতে কী কী এঁকেছিল?', answer: 'রাজু নদী, নৌকা, গাছপালা ও পাখির ছবি এঁকেছিল।' },
            { label: 'ঘ)', prompt: 'গ্রাম ও শহরের একটি প্রধান পার্থক্য লেখ।', answer: 'গ্রামে গাছপালা ও খোলা মাঠ বেশি; শহরে বড়ো দালানকোঠা ও যানবাহন বেশি।' },
            { label: 'ঙ)', prompt: 'বিড়াল ছানাটি দেখতে কেমন ছিল?', answer: 'বিড়াল ছানাটি ছিল নরম, তুলতুলে ও মিষ্টি।' },
          ],
        },
        {
          sl: '৪',
          title: 'সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ কর।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'মৌমাছি, মৌমাছি, কোথা যাও ___ নাচি।', answer: 'নাচি' },
            { label: 'খ)', prompt: 'প্রজাপতির পাখায় অনেক ___ থাকে।', answer: 'রঙ' },
            { label: 'গ)', prompt: 'গ্রাম বাংলার প্রকৃতি খুব ___।', answer: 'সুন্দর' },
            { label: 'ঘ)', prompt: 'বড়োদের প্রতি ___ দেখানো উচিত।', answer: 'শ্রদ্ধা' },
            { label: 'ঙ)', prompt: 'আলস্য ছেড়ে নিয়মিত ___ করা উচিত।', answer: 'কাজ' },
          ],
        },
        {
          sl: '৫',
          title: 'কবিতার নাম ও কবির নামসহ ‘কাজের আনন্দ’ অথবা ‘প্রজাপতি’ ছড়ার ৮ চরণ লেখ।',
          marksLabel: '২+২+৬=১০',
          marks: 10,
          items: [
            {
              label: 'ক)',
              prompt: 'কাজের আনন্দ কবিতার প্রথম ৮ চরণ লেখ:',
              answer: 'কাজের আনন্দ — নবকৃষ্ণ ভট্টাচার্য\nমৌমাছি, মৌমাছি,\nকোথা যাও নাচি নাচি,\nদাঁড়াও না একবার ভাই।\nঐ ফুল ফোটে বনে,\nযাই মধু আহরণে,\nদাঁড়াবার সময় তো নাই।\nছোটো পাখি, ছোটো পাখি,\nকিচিমিচি ডাকি ডাকি,\nকোথা যাও বলে যাও শুনি।',
            },
          ],
        },
        {
          sl: '৬',
          title: '‘আমাদের গ্রাম’ অথবা ‘প্রজাপতি’ বিষয়ে ৫টি বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            {
              label: 'ক)',
              prompt: '‘প্রজাপতি’ সম্পর্কে ৫টি বাক্য লেখ:',
              answer: '১) প্রজাপতি খুব সুন্দর ও ছোট্ট পতঙ্গ।\n২) এর রঙিন দুটি ডানা আছে।\n৩) প্রজাপতি ফুলে ফুলে উড়ে মধু খায়।\n৪) বাগানে প্রজাপতি উড়তে দেখলে খুব ভালো লাগে।\n৫) আমাদের প্রজাপতি ধরা বা কষ্ট দেওয়া উচিত নয়।',
            },
          ],
        },
        {
          sl: '৭',
          title: 'ছক পূরণ কর বা বিরামচিহ্ন বসাও।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'সে খুব সুন্দর ছবি আঁকে', answer: 'সে খুব সুন্দর ছবি আঁকে।' },
            { label: 'খ)', prompt: 'তুমি কি শহরে গিয়েছ', answer: 'তুমি কি শহরে গিয়েছ?' },
            { label: 'গ)', prompt: 'আম কাঁঠাল ও লিচু আমার প্রিয় ফল', answer: 'আম, কাঁঠাল ও লিচু আমার প্রিয় ফল।' },
            { label: 'ঘ)', prompt: 'পিপীলিকা কখন খাদ্য সঞ্চয় করে', answer: 'পিপীলিকা কখন খাদ্য সঞ্চয় করে?' },
            { label: 'ঙ)', prompt: 'কাজের মধ্যেই প্রকৃত আনন্দ', answer: 'কাজের মধ্যেই প্রকৃত আনন্দ।' },
          ],
        },
      ],
    },
    {
      setNumber: 3,
      setTitle: 'নমুনা প্রশ্ন সেট–৩ (৩য় প্রান্তিক মূল্যায়ন)',
      termLabel: '৩য় প্রান্তিক',
      syllabusScope: 'পাঠ ২১–২৯: ছয় ঋতু, নববর্ষ, আমাদের ছোটো নদী, মুক্তিসেনা, দুখু মিয়ার জীবন, স্কুলের মাঠে',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'শব্দের অর্থ লেখ / এলোমেলো শব্দ সাজিয়ে বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শব্দার্থ লেখ: বাঁকে, হাঁটু জল', answer: 'বাঁকে = নদীর বাঁকানো অংশে; হাঁটু জল = হাঁটু পর্যন্ত গভীর পানি।' },
            { label: 'খ)', prompt: 'সাজিয়ে লেখ: ঋতুর / বাংলাদেশ / দেশ / ছয়।', answer: 'বাংলাদেশ ছয় ঋতুর দেশ।' },
            { label: 'গ)', prompt: 'সাজিয়ে লেখ: নববর্ষ / পহেলা / বৈশাখে / হয়।', answer: 'পহেলা বৈশাখে নববর্ষ হয়।' },
            { label: 'ঘ)', prompt: 'শব্দার্থ লেখ: বৈশাখ, চিকচিক', answer: 'বৈশাখ = বাংলা বছরের প্রথম মাস; চিকচিক = ঝকমক করা।' },
            { label: 'ঙ)', prompt: 'সাজিয়ে লেখ: আমাদের / কাজী নজরুল ইসলাম / জাতীয় কবি।', answer: 'কাজী নজরুল ইসলাম আমাদের জাতীয় কবি।' },
          ],
        },
        {
          sl: '২',
          title: 'যুক্তব্যঞ্জন ভেঙে শব্দ তৈরি কর (১০টি)।',
          marksLabel: '১×১০=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'গ্রী, ব্দ, শ্ম, ষ্ঠ, ণ্ট', answer: 'গ্রী=গ+র-ফলা (গ্রীষ্ম), ব্দ=ব+দ (শব্দ), শ্ম=শ+ম (রশ্মি), ষ্ঠ=ষ+ঠ (শ্রেষ্ঠ), ণ্ট=ণ+ট (ঘণ্টা)' },
            { label: 'খ)', prompt: 'প্ত, ন্ধ, স্ট, ক্তি, ত্য', answer: 'প্ত=প+ত (সপ্তাহ), ন্ধ=ন+ধ (বন্ধু), স্ট=স+ট (আগস্ট), ক্তি=ক+ত (মুক্তি), ত্য=ত+য-ফলা (সত্য)' },
          ],
        },
        {
          sl: '৩',
          title: 'নিচের প্রশ্নগুলোর উত্তর লেখ।',
          marksLabel: '২×৫=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'দুখু মিয়া ছোটবেলায় কোথায় জন্মগ্রহণ করেন এবং তাঁর প্রকৃত নাম কী?', answer: 'তাঁর প্রকৃত নাম কাজী নজরুল ইসলাম; তিনি চুরুলিয়া গ্রামে জন্মগ্রহণ করেন।' },
            { label: 'খ)', prompt: 'বাংলাদেশে কয়টি ঋতু এবং কী কী?', answer: '৬টি ঋতু — গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত।' },
            { label: 'গ)', prompt: 'বৈশাখ মাসে আমাদের ছোটো নদীতে কেমন জল থাকে?', answer: 'বৈশাখ মাসে নদীতে হাঁটু জল থাকে।' },
            { label: 'ঘ)', prompt: 'মুক্তিসেনারা কেন যুদ্ধ করেছিলেন?', answer: 'আমাদের প্রিয় মাতৃভূমি বাংলাদেশকে স্বাধীন করার জন্য।' },
            { label: 'ঙ)', prompt: 'পহেলা বৈশাখে আমরা কী উৎসব পালন করি?', answer: 'বাংলা নববর্ষ পালন করি।' },
          ],
        },
        {
          sl: '৪',
          title: 'সঠিক উত্তর বাছাই করে শূন্যস্থান পূরণ কর।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'গ্রীষ্মের পর ___ ঋতু আসে।', answer: 'বর্ষা' },
            { label: 'খ)', prompt: 'বৈশাখ ও জ্যৈষ্ঠ মাস নিয়ে ___ কাল হয়।', answer: 'গ্রীষ্ম' },
            { label: 'গ)', prompt: 'দুই কূলে বনে বনে পড়ে যায় ___।', answer: 'সাড়া' },
            { label: 'ঘ)', prompt: 'কাজী নজরুল ইসলামের ডাকনাম ছিল ___।', answer: 'দুখু মিয়া' },
            { label: 'ঙ)', prompt: 'বর্ষার রিমঝিম বর্ষণে নদীর দুই কূল ___ ওঠে।', answer: 'ভরে' },
          ],
        },
        {
          sl: '৫',
          title: 'কবিতা ও কবির নামসহ ‘আমাদের ছোটো নদী’ কবিতার প্রথম ৮ চরণ লেখ।',
          marksLabel: '২+২+৬=১০',
          marks: 10,
          items: [
            {
              label: 'ক)',
              prompt: '‘আমাদের ছোটো নদী’ কবিতাটি লেখ:',
              answer: 'আমাদের ছোটো নদী — রবীন্দ্রনাথ ঠাকুর\nআমাদের ছোটো নদী চলে বাঁকে বাঁকে\nবৈশাখ মাসে তার হাঁটু জল থাকে।\nপার হয়ে যায় গরু, পার হয় গাড়ি,\nদুই ধার উঁচু তার, ঢালু তার পাড়ি।\nচিকচিক করে বালি, কোথা নাই কাদা,\nএক ধারে কাশবন ফুলে ফুলে সাদা।\nকিচিমিচি করে সেথা শালিকের ঝাঁক,\nরাতে ওঠে থেকে থেকে শিয়ালের হাঁক।',
            },
          ],
        },
        {
          sl: '৬',
          title: '‘বাংলাদেশের ছয় ঋতু’ অথবা ‘শীতকাল’ বিষয়ে ৫টি বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            {
              label: 'ক)',
              prompt: '৫টি বাক্য লেখ:',
              answer: '১) বাংলাদেশ ছয় ঋতুর দেশ।\n২) ঋতুগুলো হলো গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত।\n৩) প্রতি দুই মাস পরপর একটি নতুন ঋতু আসে।\n৪) বসন্তকে ঋতুরাজ বলা হয়।\n৫) ছয় ঋতুর এই রূপবৈচিত্র্যে বাংলাদেশ অপরূপ সুন্দর।',
            },
          ],
        },
        {
          sl: '৭',
          title: 'বিরামচিহ্ন (। , ?) বসিয়ে বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'ঋতুরাজ বলা হয় কোন ঋতুকে', answer: 'ঋতুরাজ বলা হয় কোন ঋতুকে?' },
            { label: 'খ)', prompt: 'শরতে আকাশে সাদা মেঘ ভাসে', answer: 'শরতে আকাশে সাদা মেঘ ভাসে।' },
            { label: 'গ)', prompt: 'আমাদের বিদ্যালয়ের মাঠে ফুলের বাগান আছে', answer: 'আমাদের বিদ্যালয়ের মাঠে ফুলের বাগান আছে।' },
            { label: 'ঘ)', prompt: 'শীতকালে খেজুর রস পিঠা ও পুলি খাওয়া হয়', answer: 'শীতকালে খেজুর রস, পিঠা ও পুলি খাওয়া হয়।' },
            { label: 'ঙ)', prompt: 'দুখু মিয়াকে সবাই ভালোবাসতেন কেন', answer: 'দুখু মিয়াকে সবাই ভালোবাসতেন কেন?' },
          ],
        },
      ],
    },
    ...([4, 5] as const).map((num): SampleQuestionSet => ({
      setNumber: num,
      setTitle: `নমুনা প্রশ্ন সেট–${num === 4 ? '৪' : '৫'} (বার্ষিক সমন্বিত মডেল সেট)`,
      termLabel: 'বার্ষিক সমন্বিত',
      syllabusScope: 'সম্পূর্ণ দ্বিতীয় শ্রেণির আমার বাংলা বই (পাঠ ১–২৯)',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'শব্দার্থ লেখ ও এলোমেলো শব্দ সাজিয়ে বাক্য তৈরি কর।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শব্দার্থ লেখ: অজানা, সাড়া', answer: 'অজানা = যা জানা নেই; সাড়া = আলোড়ন / উত্তর।' },
            { label: 'খ)', prompt: 'শব্দার্থ লেখ: ঢালু, ঝাঁক', answer: 'ঢালু = নিচু হয়ে নামা; ঝাঁক = দল।' },
            { label: 'গ)', prompt: 'সাজিয়ে লেখ: নদীতে / চলে / নৌকা / পালতোলা।', answer: 'নদীতে পালতোলা নৌকা চলে।' },
            { label: 'ঘ)', prompt: 'সাজিয়ে লেখ: গাছে / পাখি / ডাকে / ভোরবেলা।', answer: 'ভোরবেলা গাছে পাখি ডাকে।' },
            { label: 'ঙ)', prompt: 'সাজিয়ে লেখ: আমরা / করি / সবাই / শ্রদ্ধা / শিক্ষকদের।', answer: 'আমরা সবাই শিক্ষকদের শ্রদ্ধা করি।' },
          ],
        },
        {
          sl: '২',
          title: 'যুক্তব্যঞ্জন ভেঙে একটি করে শব্দ গঠন কর (১০টি)।',
          marksLabel: '১×১০=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'ন্ড, দ্ভ, ঙ্গ, ন্থ, ধ্ব', answer: 'ন্ড=ণ+ড (দণ্ড), দ্ভ=দ+ভ (অদ্ভুত), ঙ্গ=ঙ+গ (বঙ্গ), ন্থ=ন+থ (পন্থ), ধ্ব=ধ+ব-ফলা (ধ্বনি)' },
            { label: 'খ)', prompt: 'ষ্ট, ম্ভ, ঞ্জ, দ্ধ, ব্জ', answer: 'ষ্ট=ষ+ট (কষ্ট), ম্ভ=ম+ভ (আরম্ভ), ঞ্জ=ঞ+জ (অঞ্জলি), দ্ধ=দ+ধ (যুদ্ধ), ব্জ=ব+জ (সব্জি)' },
          ],
        },
        {
          sl: '৩',
          title: 'প্রশ্নগুলোর সংক্ষিপ্ত উত্তর লেখ।',
          marksLabel: '২×৫=১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'হেমন্তকালে কৃষকের ঘরে কী উৎসব হয়?', answer: 'নবান্ন উৎসব।' },
            { label: 'খ)', prompt: '‘আমাদের ছোটো নদী’ কবিতায় দুই ধারে কী বন ফুলে সাদা থাকে?', answer: 'কাশবন।' },
            { label: 'গ)', prompt: 'শহরে মানুষ কেন যানজটে পড়ে?', answer: 'অনেক যানবাহন ও জনসংখ্যার কারণে।' },
            { label: 'ঘ)', prompt: 'মুক্তিযুদ্ধে যাঁরা যুদ্ধ করেছেন তাঁদের কী বলে?', answer: 'মুক্তিযোদ্ধা বা মুক্তিসেনা।' },
            { label: 'ঙ)', prompt: 'সিংহ আর ইঁদুরের গল্পের মূল শিক্ষা কী?', answer: 'ছোটো বলে কাউকে তুচ্ছ মনে করা উচিত নয়।' },
          ],
        },
        {
          sl: '৪',
          title: 'সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ কর।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শরৎকালে আকাশে ___ মেঘ ভাসে।', answer: 'সাদা' },
            { label: 'খ)', prompt: 'আষাঢ়-শ্রাবণ মাসে প্রচুর ___ হয়।', answer: 'বৃষ্টি' },
            { label: 'গ)', prompt: 'রবীন্দ্রনাথ ঠাকুরের লেখা কবিতাটি হলো ___।', answer: 'আমাদের ছোটো নদী' },
            { label: 'ঘ)', prompt: 'বসন্তকালে গাছে নতুন ___ গজায়।', answer: 'পাতা' },
            { label: 'ঙ)', prompt: 'মাঠে ছেলেরা ___ খেলে।', answer: 'ফুটবল / খেলা' },
          ],
        },
        {
          sl: '৫',
          title: num === 4 ? '‘কাজের আনন্দ’ কবিতার প্রথম ৮ চরণ কবি ও কবিতার নামসহ লেখ।' : '‘আমাদের ছোটো নদী’ কবিতার শেষ ৬ চরণ কবি ও কবিতার নামসহ লেখ।',
          marksLabel: '২+২+৬=১০',
          marks: 10,
          items: [
            {
              label: 'ক)',
              prompt: 'কবি ও কবিতার নামসহ কবিতাটি লেখ:',
              answer: num === 4
                ? 'কাজের আনন্দ — নবকৃষ্ণ ভট্টাচার্য\nমৌমাছি, মৌমাছি,\nকোথা যাও নাচি নাচি,\nদাঁড়াও না একবার ভাই...\n(সম্পূর্ণ ৮ চরণ)'
                : 'আমাদের ছোটো নদী — রবীন্দ্রনাথ ঠাকুর\nআষাঢ়ে বাদল নামে, নদী ভরো ভরো,\nমাতিয়া ছুটিয়া চলে ধারা খরতর...\n(৬–৮ চরণ)',
            },
          ],
        },
        {
          sl: '৬',
          title: num === 4 ? '‘স্কুলের মাঠ’ সম্পর্কে ৫টি বাক্য লেখ।' : '‘নববর্ষ’ সম্পর্কে ৫টি বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            {
              label: 'ক)',
              prompt: '৫টি বাক্য লেখ:',
              answer: num === 4
                ? '১) আমাদের স্কুলের সামনে একটি বড়ো মাঠ আছে। ২) প্রতিদিন সকালে এখানে সমাবেশ হয়। ৩) টিফিনের সময় আমরা মাঠে খেলি। ৪) মাঠের চারপাশে সুন্দর গাছপালা আছে। ৫) আমরা মাঠ পরিষ্কার রাখি।'
                : '১) পহেলা বৈশাখ বাংলা নববর্ষের প্রথম দিন। ২) এদিন বৈশাখী মেলা বসে। ৩) মানুষ নতুন পোশাক পরে। ৪) পান্তা ইলিশ ও মিষ্টিমুখ করা হয়। ৫) সবাই নতুন বছরের শুভেচ্ছা জানায়।',
            },
          ],
        },
        {
          sl: '৭',
          title: 'বিরামচিহ্ন বসিয়ে বাক্য লেখ।',
          marksLabel: '১×৫=৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'তুমি কখন বিদ্যালয়ে যাও', answer: 'তুমি কখন বিদ্যালয়ে যাও?' },
            { label: 'খ)', prompt: 'রানা মিনা ও রাজু একসাথে পড়ে', answer: 'রানা, মিনা ও রাজু একসাথে পড়ে।' },
            { label: 'গ)', prompt: 'আকাশে অনেক তারা জ্বলছে', answer: 'আকাশে অনেক তারা জ্বলছে।' },
            { label: 'ঘ)', prompt: 'কী সুন্দর ফুল', answer: 'কী সুন্দর ফুল!' },
            { label: 'ঙ)', prompt: 'মা আমাকে গল্প শোনান', answer: 'মা আমাকে গল্প শোনান।' },
          ],
        },
      ],
    })),
  ],

  // =========================================================================
  // ২. English for Today (50 Marks · 1 Hour · 5 Sets · PDF Items 1–11)
  // =========================================================================
  'English for Today': [
    {
      setNumber: 1,
      setTitle: 'Sample Question Set–1 (1st Terminal: Items 1–6)',
      termLabel: '১ম প্রান্তিক',
      syllabusScope: 'Units 1–4: Alphabet review, Numbers 1–30, Classroom Commands, Simple Questions',
      duration: '1 Hour',
      fullMarks: 50,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Match the words with the picture descriptions.',
          marksLabel: '2×5=10',
          marks: 10,
          matchingPairs: [
            { left: 'Apple', right: '[Picture of a red apple]' },
            { left: 'Book', right: '[Picture of an open book]' },
            { left: 'Cat', right: '[Picture of a cat]' },
            { left: 'Door', right: '[Picture of a wooden door]' },
            { left: 'Egg', right: '[Picture of a white egg]' },
          ],
          items: [],
        },
        {
          sl: '2',
          title: 'Write the English word for each given picture.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: '[Picture: একটি গাছ]  → ___', answer: 'Tree' },
            { label: 'b)', prompt: '[Picture: একটি সূর্য]  → ___', answer: 'Sun' },
            { label: 'c)', prompt: '[Picture: একটি মাছ]  → ___', answer: 'Fish' },
            { label: 'd)', prompt: '[Picture: একটি কলম]  → ___', answer: 'Pen' },
            { label: 'e)', prompt: '[Picture: একটি ছাতা]  → ___', answer: 'Umbrella' },
          ],
        },
        {
          sl: '3',
          title: 'Rearrange the letters to make meaningful words.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'l b a l', answer: 'ball' },
            { label: 'b)', prompt: 't k e i', answer: 'kite' },
            { label: 'c)', prompt: 'm o o n (o m n o)', answer: 'moon' },
            { label: 'd)', prompt: 't a r s', answer: 'star' },
            { label: 'e)', prompt: 'b i r d (r i d b)', answer: 'bird' },
          ],
        },
        {
          sl: '4',
          title: 'Write the missing numbers in figures in the blanks (1–30).',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: '11  ___  13', answer: '12' },
            { label: 'b)', prompt: '19  ___  21', answer: '20' },
            { label: 'c)', prompt: '24  ___  26', answer: '25' },
            { label: 'd)', prompt: 'Twelve  = ___', answer: '12' },
            { label: 'e)', prompt: 'Thirty  = ___', answer: '30' },
          ],
        },
        {
          sl: '5',
          title: 'Write the numbers in words.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: '14  → ___', answer: 'Fourteen' },
            { label: 'b)', prompt: '18  → ___', answer: 'Eighteen' },
            { label: 'c)', prompt: '22  → ___', answer: 'Twenty-two' },
            { label: 'd)', prompt: '25  → ___', answer: 'Twenty-five' },
            { label: 'e)', prompt: '29  → ___', answer: 'Twenty-nine' },
          ],
        },
        {
          sl: '6',
          title: 'Complete the dialogue using the relevant information (name, age, class, school, goodbye).',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Rina: Hello! What is your ___?', answer: 'name' },
            { label: 'b)', prompt: 'Raju: My name is ___.', answer: 'Raju' },
            { label: 'c)', prompt: 'Rina: How ___ are you?', answer: 'old' },
            { label: 'd)', prompt: 'Raju: I am seven ___ old.', answer: 'years' },
            { label: 'e)', prompt: 'Rina: What ___ do you read in?  Raju: Class Two.', answer: 'class' },
          ],
        },
      ],
    },
    {
      setNumber: 2,
      setTitle: 'Sample Question Set–2 (2nd Terminal: Items 1–7 Selected = 50 Marks)',
      termLabel: '২য় প্রান্তিক',
      syllabusScope: 'Units 5–7: Days of the Week, Rima & the Seed, Sounds, Colours, Shapes & Signs',
      duration: '1 Hour',
      fullMarks: 50,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Match the words with the given pictures.',
          marksLabel: '2×5=10',
          marks: 10,
          matchingPairs: [
            { left: 'Seed', right: '[Picture of a small seed]' },
            { left: 'Tub', right: '[Picture of a flower tub]' },
            { left: 'Triangle', right: '[Picture of ▲]' },
            { left: 'Circle', right: '[Picture of ●]' },
            { left: 'Rainbow', right: '[Picture of a 7-colour rainbow]' },
          ],
          items: [],
        },
        {
          sl: '2',
          title: 'Rearrange the letters to make meaningful words.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'r e e g n', answer: 'green' },
            { label: 'b)', prompt: 's p h a e', answer: 'shape' },
            { label: 'c)', prompt: 'w a t r e', answer: 'water' },
            { label: 'd)', prompt: 'l p a n t', answer: 'plant' },
            { label: 'e)', prompt: 'y l o l e w', answer: 'yellow' },
          ],
        },
        {
          sl: '3',
          title: 'Write the numbers in figures and in words.',
          marksLabel: '1×10=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Write in figures: Thirty-one, Thirty-five, Forty, Forty-four, Fifty', answer: '31, 35, 40, 44, 50' },
            { label: 'b)', prompt: 'Write in words: 32, 37, 41, 46, 50', answer: 'Thirty-two, Thirty-seven, Forty-one, Forty-six, Fifty' },
          ],
        },
        {
          sl: '4',
          title: 'Complete the dialogue between Rima and her father.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Father: What is ___ in your hand, Rima?', answer: 'that' },
            { label: 'b)', prompt: 'Rima: It is a ___ (seed / book).', answer: 'seed' },
            { label: 'c)', prompt: 'Father: Put it in a ___ with soil.', answer: 'tub' },
            { label: 'd)', prompt: 'Rima: Shall I ___ it every day?', answer: 'water' },
            { label: 'e)', prompt: 'Father: Yes, put it in the ___ too.', answer: 'sun' },
          ],
        },
        {
          sl: '5',
          title: 'Write the names of weekdays, colours and shapes.',
          marksLabel: '10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Write the names of 5 weekdays (Saturday to Wednesday):', answer: 'Saturday, Sunday, Monday, Tuesday, Wednesday' },
            { label: 'b)', prompt: 'Write the names of 3 colours and 2 shapes:', answer: 'Colours: Red, Green, Blue; Shapes: Circle, Square' },
          ],
        },
      ],
    },
    {
      setNumber: 3,
      setTitle: 'Sample Question Set–3 (3rd Terminal: Comprehensive Items from 1–11)',
      termLabel: '৩য় প্রান্তিক',
      syllabusScope: 'Units 8–10: Family & Friends, Animals & Birds, The Crow and the Jar, The Boys and the Frog',
      duration: '1 Hour',
      fullMarks: 50,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Read the text and answer Questions (i) MCQ and (ii) Fill in the blanks (Item 8).',
          marksLabel: '1×10=10',
          marks: 10,
          passageTitle: 'The Crow and the Jar',
          passageText: 'It is a hot summer day. A crow is very thirsty. He flies from here to there in search of water. At last he sees a jar under a tree. There is a little water at the bottom of the jar. The crow drops small pebbles into the jar. The water rises up and the crow drinks water happily.',
          items: [
            { label: 'i-a)', prompt: 'MCQ: The crow is very ___.', options: ['hungry', 'thirsty', 'tired', 'happy'], answer: 'thirsty' },
            { label: 'i-b)', prompt: 'MCQ: What does the crow see under a tree?', options: ['A pond', 'A river', 'A jar', 'A glass'], answer: 'A jar' },
            { label: 'i-c)', prompt: 'MCQ: Where is the water in the jar?', options: ['At the top', 'At the middle', 'At the bottom', 'Outside'], answer: 'At the bottom' },
            { label: 'i-d)', prompt: 'MCQ: What does the crow drop into the jar?', options: ['Leaves', 'Pebbles', 'Flowers', 'Sticks'], answer: 'Pebbles' },
            { label: 'i-e)', prompt: 'MCQ: How is the day?', options: ['Cold', 'Rainy', 'Hot summer', 'Windy'], answer: 'Hot summer' },
            { label: 'ii-a)', prompt: 'Fill blank: A crow is very ___.', answer: 'thirsty' },
            { label: 'ii-b)', prompt: 'Fill blank: He looks for ___.', answer: 'water' },
            { label: 'ii-c)', prompt: 'Fill blank: He sees a ___ under a tree.', answer: 'jar' },
            { label: 'ii-d)', prompt: 'Fill blank: The crow drops ___ into the jar.', answer: 'pebbles' },
            { label: 'ii-e)', prompt: 'Fill blank: The water ___ up to the top.', answer: 'rises' },
          ],
        },
        {
          sl: '2',
          title: 'Rearrange the letters & Write words for pictures (Items 2 & 3).',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Rearrange: c w r o', answer: 'crow' },
            { label: 'b)', prompt: 'Rearrange: r o f g', answer: 'frog' },
            { label: 'c)', prompt: 'Rearrange: f m a i l y', answer: 'family' },
            { label: 'd)', prompt: 'Picture word [একটি হাঁস]: ___', answer: 'Duck' },
            { label: 'e)', prompt: 'Picture word [একটি বাঘ]: ___', answer: 'Tiger' },
          ],
        },
        {
          sl: '3',
          title: 'Write the names of weekdays, colours, shapes and numbers in words (Items 5 & 7).',
          marksLabel: '1×10=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'What day comes after Wednesday? ___', answer: 'Thursday' },
            { label: 'b)', prompt: 'What is the last day of the week? ___', answer: 'Friday' },
            { label: 'c)', prompt: 'Name the colour of the sky: ___', answer: 'Blue' },
            { label: 'd)', prompt: 'Name a shape with 3 sides: ___', answer: 'Triangle' },
            { label: 'e)', prompt: 'Name a shape with 4 equal sides: ___', answer: 'Square' },
            { label: 'f–j)', prompt: 'Write in words: 60, 75, 80, 90, 100', answer: 'Sixty, Seventy-five, Eighty, Ninety, One hundred' },
          ],
        },
        {
          sl: '4',
          title: 'Use correct articles (a/an) and capital letters/punctuation marks (Item 9).',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'This is ___ orange. (a / an)', answer: 'an' },
            { label: 'b)', prompt: 'I have ___ pen. (a / an)', answer: 'a' },
            { label: 'c)', prompt: 'Punctuate: what is your name', answer: 'What is your name?' },
            { label: 'd)', prompt: 'Punctuate: mina lives in dhaka', answer: 'Mina lives in Dhaka.' },
            { label: 'e)', prompt: 'He is ___ honest man. (a / an)', answer: 'an' },
          ],
        },
        {
          sl: '5',
          title: 'Make 5 meaningful sentences from the substitution table (Item 10).',
          marksLabel: '2×5=10',
          marks: 10,
          tableHeaders: ['Column A', 'Column B', 'Column C'],
          tableRows: [
            ['A cow', 'lives', 'grass.'],
            ['A bird', 'eats', 'in the tree.'],
            ['A fish', 'flies', 'in water.'],
            ['I', 'go', 'to school.'],
            ['We', 'love', 'our country.'],
          ],
          items: [
            { label: '1–5)', prompt: 'Write 5 meaningful sentences:', answer: '1. A cow eats grass. 2. A bird lives/flies in the tree. 3. A fish lives in water. 4. I go to school. 5. We love our country.' },
          ],
        },
        {
          sl: '6',
          title: 'Write 5 sentences about "My Family" by answering the guiding questions (Item 11).',
          marksLabel: '5',
          marks: 5,
          items: [
            {
              label: 'Questions',
              prompt: '(a) How many members are in your family? (b) What is your father? (c) What is your mother? (d) Do you have brothers or sisters? (e) How do you feel about your family?',
              answer: '1. There are four members in my family. 2. My father is a teacher/farmer. 3. My mother is a homemaker. 4. I have one younger sister. 5. I love my family very much.',
            },
          ],
        },
      ],
    },
    ...([4, 5] as const).map((num): SampleQuestionSet => ({
      setNumber: num,
      setTitle: `Sample Question Set–${num} (Annual Full-Syllabus Model Set)`,
      termLabel: 'বার্ষিক সমন্বিত',
      syllabusScope: 'Full Book (Units 1–10): Reading Comprehension, Grammar, Substitution Table & Guided Writing',
      duration: '1 Hour',
      fullMarks: 50,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Read the text and answer MCQ (5) and Fill in the blanks (5).',
          marksLabel: '1×10=10',
          marks: 10,
          passageTitle: num === 4 ? 'The Boys and the Frog' : 'My Friend Mita',
          passageText: num === 4
            ? 'Two boys are playing near a pond. They see some frogs in the pond. The boys start throwing stones at the frogs. One big frog puts its head out of the water and says, "Please stop! What is play to you is death to us." The boys feel sorry and go away.'
            : 'Mita is eight years old. She reads in class two. Her school is near her house. She goes to school on foot every morning. She likes drawing pictures and singing songs with her friends.',
          items: num === 4
            ? [
                { label: 'i-a)', prompt: 'Where are the boys playing?', options: ['In a park', 'Near a pond', 'In school', 'At home'], answer: 'Near a pond' },
                { label: 'i-b)', prompt: 'What do they throw at the frogs?', options: ['Balls', 'Stones', 'Flowers', 'Leaves'], answer: 'Stones' },
                { label: 'i-c)', prompt: 'Who speaks to the boys?', options: ['A fish', 'A big frog', 'A duck', 'A bird'], answer: 'A big frog' },
                { label: 'i-d)', prompt: 'How do the boys feel at the end?', options: ['Angry', 'Happy', 'Sorry', 'Proud'], answer: 'Sorry' },
                { label: 'i-e)', prompt: 'We should be ___ to animals.', options: ['cruel', 'kind', 'rude', 'angry'], answer: 'kind' },
                { label: 'ii-a)', prompt: 'Two boys play near a ___.', answer: 'pond' },
                { label: 'ii-b)', prompt: 'They see ___ in the water.', answer: 'frogs' },
                { label: 'ii-c)', prompt: 'Throwing stones is ___ for the frogs.', answer: 'death' },
                { label: 'ii-d)', prompt: 'The frog asks them to ___.', answer: 'stop' },
                { label: 'ii-e)', prompt: 'The boys say ___ and leave.', answer: 'sorry' },
              ]
            : [
                { label: 'i-a)', prompt: 'How old is Mita?', options: ['Six', 'Seven', 'Eight', 'Nine'], answer: 'Eight' },
                { label: 'i-b)', prompt: 'What class does Mita read in?', options: ['Class One', 'Class Two', 'Class Three', 'Class Four'], answer: 'Class Two' },
                { label: 'i-c)', prompt: 'How does she go to school?', options: ['By bus', 'By rickshaw', 'On foot', 'By boat'], answer: 'On foot' },
                { label: 'i-d)', prompt: 'When does she go to school?', options: ['In the morning', 'At noon', 'At night', 'In the evening'], answer: 'In the morning' },
                { label: 'i-e)', prompt: 'What does she like doing?', options: ['Sleeping', 'Fighting', 'Drawing and singing', 'Cooking'], answer: 'Drawing and singing' },
                { label: 'ii-a)', prompt: 'Mita is ___ years old.', answer: 'eight' },
                { label: 'ii-b)', prompt: 'Her school is ___ her house.', answer: 'near' },
                { label: 'ii-c)', prompt: 'She goes to school on ___.', answer: 'foot' },
                { label: 'ii-d)', prompt: 'She likes ___ pictures.', answer: 'drawing' },
                { label: 'ii-e)', prompt: 'She sings with her ___.', answer: 'friends' },
              ],
        },
        {
          sl: '2',
          title: 'Match words with pictures & Rearrange letters to make words.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Rearrange: d o n p', answer: 'pond' },
            { label: 'b)', prompt: 'Rearrange: s t e o n', answer: 'stone' },
            { label: 'c)', prompt: 'Rearrange: f i r e d n', answer: 'friend' },
            { label: 'd)', prompt: 'Write word for [একটি ফুলের ছবি]: ___', answer: 'Flower' },
            { label: 'e)', prompt: 'Write word for [একটি বাড়ির ছবি]: ___', answer: 'House' },
          ],
        },
        {
          sl: '3',
          title: 'Write numbers in words & Complete the dialogue.',
          marksLabel: '1×10=10',
          marks: 10,
          items: [
            { label: 'a–e)', prompt: 'Write in words: 45, 58, 72, 84, 99', answer: 'Forty-five, Fifty-eight, Seventy-two, Eighty-four, Ninety-nine' },
            { label: 'f–j)', prompt: 'Complete dialogue: Teacher: Good ___. Student: Good morning, ___. Teacher: ___ are you? Student: I am ___, thank ___.', answer: 'morning, teacher/ma’am/sir, How, fine, you' },
          ],
        },
        {
          sl: '4',
          title: 'Use correct articles (a/an/the) and punctuation marks.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'I see ___ elephant. (a / an)', answer: 'an' },
            { label: 'b)', prompt: '___ sun rises in the east. (A / The)', answer: 'The' },
            { label: 'c)', prompt: 'She has ___ umbrella. (a / an)', answer: 'an' },
            { label: 'd)', prompt: 'Punctuate: where do you live', answer: 'Where do you live?' },
            { label: 'e)', prompt: 'Punctuate: friday is a holiday', answer: 'Friday is a holiday.' },
          ],
        },
        {
          sl: '5',
          title: 'Make 5 sentences from the substitution table.',
          marksLabel: '2×5=10',
          marks: 10,
          tableHeaders: ['Subject', 'Verb', 'Object / Extension'],
          tableRows: [
            ['Saturdays', 'come', 'after Fridays.'],
            ['Red and green', 'are', 'our flag colours.'],
            ['A farmer', 'grows', 'crops in the field.'],
            ['We', 'wash', 'our hands before eating.'],
            ['The moon', 'shines', 'at night.'],
          ],
          items: [
            { label: '1–5)', prompt: 'Write the 5 sentences:', answer: '1. Saturdays come after Fridays. 2. Red and green are our flag colours. 3. A farmer grows crops in the field. 4. We wash our hands before eating. 5. The moon shines at night.' },
          ],
        },
        {
          sl: '6',
          title: num === 4 ? 'Write 5 sentences about "My School".' : 'Write 5 sentences about "My Pet / Favourite Bird".',
          marksLabel: '5',
          marks: 5,
          items: [
            {
              label: 'Composition',
              prompt: num === 4
                ? 'Write 5 sentences about "My School" using your own words:'
                : 'Write 5 sentences about "My Favourite Bird":',
              answer: num === 4
                ? '1. The name of my school is Kola Government Primary School. 2. It is a clean and beautiful school. 3. There are five classrooms and a big playground. 4. Our teachers are very kind and helpful. 5. I love my school very much.'
                : '1. My favourite bird is the Doel. 2. It is our national bird. 3. Its feathers are black and white. 4. It sings very sweetly in the morning. 5. It eats tiny insects and grains.',
            },
          ],
        },
      ],
    })),
  ],

  // =========================================================================
  // ৩. প্রাথমিক গণিত (৫০ নম্বর · ১ ঘণ্টা · ৫ সেট · প্রান্তিকভিত্তিক)
  // =========================================================================
  'প্রাথমিক গণিত': [
    {
      setNumber: 1,
      setTitle: 'নমুনা প্রশ্ন সেট–১ (১ম প্রান্তিক মূল্যায়ন)',
      termLabel: '১ম প্রান্তিক',
      syllabusScope: 'অধ্যায় ১–২ক: সংখ্যা (১০১–১০০০), জোড়-বিজোড়, ক্রমবাচক সংখ্যা, যোগ ও জ্যামিতিক আকৃতি',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'নিচের সংখ্যাগুলো কথায় লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '১৩৫ → ___', answer: 'একশত পঁয়ত্রিশ' },
            { label: 'খ)', prompt: '২৭৮ → ___', answer: 'দুইশত আটাত্তর' },
            { label: 'গ)', prompt: '৪০৯ → ___', answer: 'চারশত নয়' },
            { label: 'ঘ)', prompt: '৬৫০ → ___', answer: 'ছয়শত পঞ্চাশ' },
            { label: 'ঙ)', prompt: '৯৯৯ → ___', answer: 'নয়শত নিরানব্বই' },
          ],
        },
        {
          sl: '২',
          title: 'নিচের সংখ্যাগুলো অঙ্কে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'দুইশত পঁয়তাল্লিশ → ___', answer: '২৪৫' },
            { label: 'খ)', prompt: 'পাঁচশত বারো → ___', answer: '৫১২' },
            { label: 'গ)', prompt: 'সাতশত আট → ___', answer: '৭০৮' },
            { label: 'ঘ)', prompt: 'আটশত ষাট → ___', answer: '৮৬০' },
            { label: 'ঙ)', prompt: 'এক হাজার → ___', answer: '১০০০' },
          ],
        },
        {
          sl: '৩',
          title: 'সংখ্যাটিতে কতগুলো শতক, দশ ও এক আছে তা লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '২৪৬ = ___ শত ___ দশ ___ এক', answer: '২ শত ৪ দশ ৬ এক' },
            { label: 'খ)', prompt: '৫০৮ = ___ শত ___ দশ ___ এক', answer: '৫ শত ০ দশ ৮ এক' },
            { label: 'গ)', prompt: '৭৩১ = ___ শত ___ দশ ___ এক', answer: '৭ শত ৩ দশ ১ এক' },
            { label: 'ঘ)', prompt: '৮৯০ = ___ শত ___ দশ ___ এক', answer: '৮ শত ৯ দশ ০ এক' },
            { label: 'ঙ)', prompt: '৪ শত ৬ দশ ২ এক = ___', answer: '৪৬২' },
          ],
        },
        {
          sl: '৪',
          title: 'সংখ্যাগুলো ছোটো থেকে বড়ো ক্রমানুসারে সাজিয়ে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '৩৪৫, ১২৪, ৫৮৯, ২০৯, ৪১১', answer: '১২৪, ২০৯, ৩৪৫, ৪১১, ৫৮৯' },
            { label: 'খ)', prompt: '৮১০, ৭০৫, ৯৫০, ৬৪২, ৭৮৯', answer: '৬৪২, ৭০৫, ৭৮৯, ৮১০, ৯৫০' },
          ],
        },
        {
          sl: '৫',
          title: 'প্রদত্ত সংখ্যাগুলো থেকে জোড় ও বিজোড় সংখ্যা আলাদা করে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            {
              label: 'সংখ্যাগুচ্ছ',
              prompt: '১২, ২৩, ৩৮, ৪৫, ৫৪, ৬৭, ৭০, ৮১, ৯৬, ১০৯',
              answer: 'জোড়: ১২, ৩৮, ৫৪, ৭০, ৯৬ | বিজোড়: ২৩, ৪৫, ৬৭, ৮১, ১০৯',
            },
          ],
        },
        {
          sl: '৬',
          title: 'পরবর্তী সংখ্যাগুলো কত হবে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '২৪৯-এর পরের সংখ্যা: ___', answer: '২৫০' },
            { label: 'খ)', prompt: '৩৯৯-এর পরের সংখ্যা: ___', answer: '৪০০' },
            { label: 'গ)', prompt: '৫০৮-এর পরের সংখ্যা: ___', answer: '৫০৯' },
            { label: 'ঘ)', prompt: '৭৯৯-এর পরের সংখ্যা: ___', answer: '৮০০' },
            { label: 'ঙ)', prompt: '৯৯৯-এর পরের সংখ্যা: ___', answer: '১০০০' },
          ],
        },
        {
          sl: '৭',
          title: 'ক্রমবাচক সংখ্যা লেখ (সংক্ষিপ্ত রূপ ও পূর্ণ রূপ)।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '১-এর ক্রমবাচক সংখ্যা: ___', answer: 'প্রথম (১ম)' },
            { label: 'খ)', prompt: '৩-এর ক্রমবাচক সংখ্যা: ___', answer: 'তৃতীয় (৩য়)' },
            { label: 'গ)', prompt: '৫-এর ক্রমবাচক সংখ্যা: ___', answer: 'পঞ্চম (৫ম)' },
            { label: 'ঘ)', prompt: '৮-এর ক্রমবাচক সংখ্যা: ___', answer: 'অষ্টম (৮ম)' },
            { label: 'ঙ)', prompt: '১০-এর ক্রমবাচক সংখ্যা: ___', answer: 'দশম (১০ম)' },
          ],
        },
        {
          sl: '৮',
          title: 'যোগ কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '২৩ + ১৪ = ___', answer: '৩৭' },
            { label: 'খ)', prompt: '৪৫ + ৩২ = ___', answer: '৭৭' },
            { label: 'গ)', prompt: '১২০ + ৬৫ = ___', answer: '১৮৫' },
            { label: 'ঘ)', prompt: '৩৪০ + ২৫০ = ___', answer: '৫৯০' },
            { label: 'ঙ)', prompt: '৫১২ + ২৩৬ = ___', answer: '৭৪৮' },
          ],
        },
        {
          sl: '৯',
          title: 'যোগের সমস্যা সমাধান কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'একটি বিদ্যালয়ে ২য় শ্রেণিতে ৩৪ জন ছাত্র ও ২৯ জন ছাত্রী আছে। ২য় শ্রেণিতে মোট কতজন শিক্ষার্থী আছে?', answer: '৩৪ + ২৯ = ৬৩ জন শিক্ষার্থী।' },
          ],
        },
        {
          sl: '১০',
          title: 'পাঁচটি পরিচিত বস্তুর জ্যামিতিক আকৃতির নাম লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '১) ফুটবল  ২) বই  ৩) সিঙাড়া  ৪) বৃত্তাকার মুদ্রা  ৫) ইট', answer: '১) গোলক/বৃত্ত, ২) আয়তাকার/চতুর্ভুজ, ৩) ত্রিভুজ, ৪) বৃত্ত, ৫) ঘনবস্তু/আয়তাকার' },
          ],
        },
      ],
    },
    {
      setNumber: 2,
      setTitle: 'নমুনা প্রশ্ন সেট–২ (২য় প্রান্তিক মূল্যায়ন)',
      termLabel: '২য় প্রান্তিক',
      syllabusScope: 'অধ্যায় ২খ–৩: হাতে রেখে যোগ-বিয়োগ ও জ্যামিতিক আকৃতির মিলকরণ',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'বিয়োগ কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '৪৮ - ২৩ = ___', answer: '২৫' },
            { label: 'খ)', prompt: '৭৫ - ৩৯ = ___', answer: '৩৬' },
            { label: 'গ)', prompt: '৯২ - ৪৭ = ___', answer: '৪৫' },
            { label: 'ঘ)', prompt: '৩৫০ - ১২০ = ___', answer: '২৩০' },
            { label: 'ঙ)', prompt: '৫০০ - ২৩৫ = ___', answer: '২৬৫' },
          ],
        },
        {
          sl: '২',
          title: 'বিয়োগের সমস্যা সমাধান কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'সোহেলের কাছে ৭৫টি আম ছিল। সে ২৫টি আম বাজারে বিক্রি করল। তার কাছে আর কয়টি আম রইল?', answer: '৭৫ - ২৫ = ৫০টি আম।' },
          ],
        },
        {
          sl: '৩',
          title: 'খালি ঘর পূরণ কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: '১৮ + ___ = ৩০', answer: '১২' },
            { label: 'খ)', prompt: '___ - ১৫ = ২৫', answer: '৪০' },
            { label: 'গ)', prompt: '৪৫ - ___ = ২০', answer: '২৫' },
            { label: 'ঘ)', prompt: '৬৫ + ১৯ = ___', answer: '৮৪' },
            { label: 'ঙ)', prompt: '১০০ - ৫৫ = ___', answer: '৪৫' },
          ],
        },
        {
          sl: '৪',
          title: 'যোগ ও বিয়োগ সংক্রান্ত সমস্যা।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'একটি বাসে ৪৫ জন যাত্রী ছিল। পরবর্তী স্টপেজে ১২ জন নামল ও ১৮ জন উঠল। এখন বাসে কতজন যাত্রী আছে?', answer: '৪৫ - ১২ = ৩৩; ৩৩ + ১৮ = ৫১ জন যাত্রী।' },
          ],
        },
        {
          sl: '৫',
          title: 'যোগ সংক্রান্ত সমস্যা (হাতে রেখে — ২টি)।',
          marksLabel: '১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: '১ম বাগানে ১৮৭টি ও ২য় বাগানে ২৪৫টি গোলাপ গাছ আছে। দুই বাগানে মোট কয়টি গোলাপ গাছ আছে?', answer: '১৮৭ + ২৪৫ = ৪৩২টি গাছ।' },
            { label: 'খ)', prompt: 'মিনা ৩৭৫ টাকার বই ও ২৪৮ টাকার খাতা কিনল। সে মোট কত টাকার জিনিস কিনল?', answer: '৩৭৫ + ২৪৮ = ৬২৩ টাকা।' },
          ],
        },
        {
          sl: '৬',
          title: 'বিয়োগ সংক্রান্ত সমস্যা (হাতে রেখে — ১টি)।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'একটি খামারে ৫২৩টি হাঁস ছিল। তা থেকে ২৭৮টি হাঁস বিক্রি করা হলো। খামারে আর কয়টি হাঁস থাকল?', answer: '৫২৩ - ২৭৮ = ২৪৫টি হাঁস।' },
          ],
        },
        {
          sl: '৭',
          title: 'যোগ ও বিয়োগ সংক্রান্ত সমস্যা (হাতে রেখে — ২টি)।',
          marksLabel: '১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'আকাশের কাছে ৪৫০ টাকা ছিল। বাবা তাকে আরও ২৭৫ টাকা দিলেন। তা থেকে সে ৩৯০ টাকার জামা কিনল। তার কাছে আর কত টাকা রইল?', answer: '৪৫০ + ২৭৫ = ৭২৫; ৭২৫ - ৩৯০ = ৩৩৫ টাকা।' },
            { label: 'খ)', prompt: 'একটি বিদ্যালয়ে ৩২৪ জন ছাত্র ও ২৯৬ জন ছাত্রী ছিল। নতুন বছরে ৪৮ জন শিক্ষার্থী চলে গেল। এখন মোট কতজন শিক্ষার্থী আছে?', answer: '৩২৪ + ২৯৬ = ৬২০; ৬২০ - ৪৮ = ৫৭২ জন।' },
          ],
        },
        {
          sl: '৮',
          title: 'বস্তুর সাথে জ্যামিতিক আকৃতিসমূহের দাগ টেনে মিল কর।',
          marksLabel: '৫',
          marks: 5,
          matchingPairs: [
            { left: 'চুড়ি / ১০ টাকার কয়েন', right: 'বৃত্ত (গোল)' },
            { left: 'খেলার লুডোর ছক্কা', right: 'বর্গ / ঘনক' },
            { left: 'ব্ল্যাকবোর্ড / বইয়ের পাতা', right: 'আয়ত / চারকোনা' },
            { left: 'কাগজের তৈরি সমুচা/তিনকোনা পতাকা', right: 'ত্রিভুজ' },
            { left: 'ডিম', right: 'ডিম্বাকৃতি' },
          ],
          items: [],
        },
      ],
    },
    ...([3, 4, 5] as const).map((num): SampleQuestionSet => ({
      setNumber: num,
      setTitle: num === 3 ? 'নমুনা প্রশ্ন সেট–৩ (৩য় প্রান্তিক মূল্যায়ন)' : `নমুনা প্রশ্ন সেট–${num === 4 ? '৪' : '৫'} (বার্ষিক সমন্বিত মডেল সেট)`,
      termLabel: num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
      syllabusScope: 'অধ্যায় ৩–৭: গুণ ও নামতা, দিন-মাস, বাংলাদেশি মুদ্রা, উপাত্ত-ট্যালি ও জ্যামিতি (৫০ নম্বর সমন্বিত)',
      duration: '১ ঘণ্টা',
      fullMarks: 50,
      sections: [
        {
          sl: '১',
          title: 'গুণ কর (৫টি)।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: num === 3 ? '৬ × ৭ = ___' : '৭ × ৮ = ___', answer: num === 3 ? '৪২' : '৫৬' },
            { label: 'খ)', prompt: num === 3 ? '৮ × ৯ = ___' : '৯ × ৬ = ___', answer: num === 3 ? '৭২' : '৫৪' },
            { label: 'গ)', prompt: num === 3 ? '৫ × ৪ = ___' : '৮ × ৫ = ___', answer: num === 3 ? '২০' : '৪০' },
            { label: 'ঘ)', prompt: num === 3 ? '৭ × ৩ = ___' : '১০ × ৯ = ___', answer: num === 3 ? '২১' : '৯০' },
            { label: 'ঙ)', prompt: num === 3 ? '১০ × ৬ = ___' : '৬ × ৪ = ___', answer: num === 3 ? '৬০' : '২৪' },
          ],
        },
        {
          sl: '২',
          title: 'গুণের সমস্যা সমাধান কর (২টি)।',
          marksLabel: '১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'একটি ঝুড়িতে ৯টি আম আছে। এরূপ ৬টি ঝুড়িতে মোট কয়টি আম থাকবে?', answer: '৯ × ৬ = ৫৪টি আম।' },
            { label: 'খ)', prompt: 'একটি কলমের দাম ৮ টাকা। ৭টি কলমের দাম কত টাকা?', answer: '৮ × ৭ = ৫৬ টাকা।' },
          ],
        },
        {
          sl: '৩',
          title: 'সাত দিনের নাম ক্রমানুসারে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'শনিবার থেকে শুরু করে সাত দিনের নাম লেখ:', answer: 'শনিবার, রবিবার, সোমবার, মঙ্গলবার, বুধবার, বৃহস্পতিবার, শুক্রবার।' },
          ],
        },
        {
          sl: '৪',
          title: 'বাংলা বা ইংরেজি বারো মাসের নাম ক্রমানুসারে লেখ।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'বাংলা বারো মাসের নাম লেখ:', answer: 'বৈশাখ, জ্যৈষ্ঠ, আষাঢ়, শ্রাবণ, ভাদ্র, আশ্বিন, কার্তিক, অগ্রহায়ণ, পৌষ, মাঘ, ফাল্গুন, চৈত্র।' },
          ],
        },
        {
          sl: '৫',
          title: 'মুদ্রা সংক্রান্ত সমস্যা সমাধান কর।',
          marksLabel: '৫',
          marks: 5,
          items: [
            { label: 'ক)', prompt: 'রিয়ার কাছে একটি ৫০ টাকার নোট ও তিনটি ১০ টাকার নোট আছে। সে ৪৫ টাকার একটি বই কিনল। তার কাছে আর কত টাকা থাকল?', answer: 'মোট = ৫০ + ৩০ = ৮০ টাকা; বাকি = ৮০ - ৪৫ = ৩৫ টাকা।' },
          ],
        },
        {
          sl: '৬',
          title: 'সংখ্যাকে ট্যালি চিহ্নে প্রকাশ কর (PDF টীকা অনুসারে ১০ থেকে ১০ বা সমন্বিত ১০ নম্বর)।',
          marksLabel: '১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'ট্যালি চিহ্নে প্রকাশ কর:  ৪,  ৭,  ৯,  ১২,  ১৫', answer: '৪ = |||| ; ৭ = |||| || ; ৯ = |||| |||| ; ১২ = |||| |||| || ; ১৫ = |||| |||| ||||' },
          ],
        },
        {
          sl: '৭',
          title: 'জ্যামিতিক আকৃতি অঙ্কন (তিনকোনা/ত্রিভুজ, চারকোনা/চতুর্ভুজ, গোলাকৃতি/বৃত্ত) [PDF টীকা: মোট ৫০ সমন্বয়ে ১০ নম্বর]।',
          marksLabel: '১০',
          marks: 10,
          items: [
            { label: 'ক)', prompt: 'স্কেল ও গোল বস্তুর সাহায্যে একটি ত্রিভুজ, একটি আয়ত/বর্গ এবং একটি বৃত্ত এঁকে প্রতিটির নাম লেখ।', answer: 'তিনকোনা = ত্রিভুজ (৩ বাহু), চারকোনা = চতুর্ভুজ (৪ বাহু), গোলাকৃতি = বৃত্ত।' },
          ],
        },
      ],
    })),
  ],

  // =========================================================================
  // ৪. সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত) (২০ নম্বর ক্লাস টেস্ট · ৫ সেট)
  // =========================================================================
  'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: num === 1 ? 'উদ্ভিদ-প্রাণী, সুষম খাদ্য ও সামাজিক সম্পর্ক' : num === 2 ? 'পানি, বায়ু, আবহাওয়া ও ঐতিহ্য' : num === 3 ? 'সম্পদ রক্ষা, নিরাপত্তা ও যোগাযোগ প্রযুক্তি' : 'সম্পূর্ণ ২য় শ্রেণির সমন্বিত অধ্যায় (১–২৩)',
    duration: 'শ্রেণি পাঠদান চলাকালীন',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'সংক্ষিপ্ত উত্তর প্রশ্ন (মৌখিক প্রশ্নের মাধ্যমে)।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: num === 1
          ? [
              { label: 'ক)', prompt: 'উদ্ভিদ খাদ্য তৈরিতে কী কী ব্যবহার করে?', answer: 'সূর্যের আলো, পানি ও বায়ু।' },
              { label: 'খ)', prompt: 'সুষম খাদ্য কাকে বলে?', answer: 'যে খাদ্যে শরীরের প্রয়োজনীয় সব পুষ্টি উপাদান পরিমিত থাকে।' },
              { label: 'গ)', prompt: 'আমাদের সমাজে কারা থাকেন?', answer: 'পরিবার, প্রতিবেশী ও বিভিন্ন পেশার মানুষ।' },
              { label: 'ঘ)', prompt: 'দুটি গৃহপালিত প্রাণীর নাম বলো।', answer: 'গরু ও ছাগল।' },
              { label: 'ঙ)', prompt: 'অন্যের বিপদে আমাদের কী করা উচিত?', answer: 'সাহায্য করা উচিত।' },
            ]
          : [
              { label: 'ক)', prompt: 'বায়ু আমরা কীভাবে অনুভব করি?', answer: 'গাছের পাতা নড়লে বা ফ্যান চললে বাতাস অনুভব করি।' },
              { label: 'খ)', prompt: 'পানি দূষণের একটি কারণ বলো।', answer: 'পুকুরে বা নদীতে ময়লা-আবর্জনা ফেলা।' },
              { label: 'গ)', prompt: 'প্রাকৃতিক সম্পদ রক্ষার একটি উপায় বলো।', answer: 'পানি ও বিদ্যুৎ অপচয় না করা।' },
              { label: 'ঘ)', prompt: 'দুটি আধুনিক যোগাযোগ প্রযুক্তির নাম বলো।', answer: 'টেলিফোন ও ইন্টারনেট।' },
              { label: 'ঙ)', prompt: 'দুর্যোগ বা জরুরি অবস্থায় সাহায্য চাইতে কী করব?', answer: 'মা-বাবা, শিক্ষক বা বড়োদের জানাব।' },
            ],
      },
      {
        sl: '২',
        title: 'শূন্যস্থান পূরণ / মিলকরণ / সঠিক উত্তরে টিক চিহ্ন প্রদান।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'সবজিতে প্রচুর ___ থাকে।', answer: 'ভিটামিন ও খনিজ' },
          { label: 'খ)', prompt: 'পানি একটি ___ সম্পদ।', answer: 'প্রাকৃতিক' },
          { label: 'গ)', prompt: 'আবহাওয়া প্রতিদিন ___ হতে পারে।', answer: 'পরিবর্তন' },
          { label: 'ঘ)', prompt: 'শহীদ মিনার আমাদের ___ স্মৃতি।', answer: 'ভাষা আন্দোলনের' },
          { label: 'ঙ)', prompt: 'খেলায় জয়-পরাজয় সহজভাবে ___ নিতে হয়।', answer: 'মেনে' },
        ],
      },
      {
        sl: '৩',
        title: 'ছবি আঁকা / রঙ করা / চিত্রে চিহ্নিতকরণ।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: num === 1 ? 'একটি উদ্ভিদ বা ফল-সবজির ঝুড়ি এঁকে রঙ কর।' : 'বৃষ্টির দৃশ্য বা নিরাপদ পানির কলস এঁকে রঙ কর।', answer: 'স্পষ্ট অঙ্কন ও সঠিক রঙ।' },
        ],
      },
      {
        sl: '৪',
        title: 'ব্যবহারিক কাজ (শিক্ষক সহায়িকা অনুযায়ী)।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'খাদ্য তালিকা বা প্রাকৃতিক সম্পদ কার্ড থেকে কোনগুলো স্বাস্থ্যকর/সঠিক তা বাছাই করে দেখাও।', answer: 'ফল, দুধ, ডিম, সবজি = সুষম খাদ্য; চিপস ও খোলা খাবার = অস্বাস্থ্যকর শনাক্তকরণ।' },
        ],
      },
    ],
  })),

  // =========================================================================
  // ৫–৮. ২য় শ্রেণির ধর্মশিক্ষা (ইসলাম, হিন্দু, বৌদ্ধ, খ্রিষ্ট) (২০ নম্বর · ৫ সেট করে)
  // =========================================================================
  'ইসলাম শিক্ষা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: num === 1 ? 'আকাইদ, আল্লাহ ও রাসুল (সা.)-এর ভালোবাসা' : num === 2 ? 'হরকতসহ আরবি পড়া, সালাত ও দোয়া' : num === 3 ? 'সততা, আমানত ও নবিজীবনের গল্প' : 'সম্পূর্ণ ২য় শ্রেণির ইসলাম শিক্ষা',
    duration: 'শ্রেণি পাঠদান চলাকালীন',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'এক কথায় উত্তর দাও।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'সবকিছুর মালিক ও পালনকর্তা কে?', answer: 'আল্লাহ তায়ালা।' },
          { label: 'খ)', prompt: 'আরবি হরকত কয়টি ও কী কী?', answer: '৩টি — যবর, যের, পেশ।' },
          { label: 'গ)', prompt: 'রাতে শোয়া ও ঘুম থেকে ওঠার দোয়া কী দিয়ে শুরু হয়?', answer: 'আল্লাহর নাম নিয়ে (আল্লাহুম্মা বিসমিকা...)।' },
          { label: 'ঘ)', prompt: 'আমানত কাকে বলে?', answer: 'কারও কাছে গচ্ছিত রাখা জিনিস বা দায়িত্ব।' },
          { label: 'ঙ)', prompt: 'সত্য কথা বলার পুরস্কার কী?', answer: 'আল্লাহর সন্তুষ্টি ও জান্নাত।' },
        ],
      },
      {
        sl: '২',
        title: 'শূন্যস্থান পূরণ কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'আমানত রক্ষা করা ___ কর্তব্য।', answer: 'ইমানদারের / সকলের' },
          { label: 'খ)', prompt: 'আল্লাহ তায়ালা ___ পছন্দ করেন না।', answer: 'মিথ্যা / অহংকার' },
          { label: 'গ)', prompt: 'সালাতের মাধ্যমে ___ শান্তি পাওয়া যায়।', answer: 'মনের' },
          { label: 'ঘ)', prompt: 'সাহাবিরা রাসুল (সা.)-কে ___ ভালোবাসতেন।', answer: 'খুব' },
          { label: 'ঙ)', prompt: 'গাছ লাগানো ___ কাজের অন্তর্ভুক্ত।', answer: 'সওয়াবের / নেক' },
        ],
      },
      {
        sl: '৩',
        title: 'দুটি বিকল্প থেকে সঠিক উত্তর বাছাই কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'নিরাপদ ও হালাল খাবার খাওয়া ___ (সুন্নত ও জরুরি / নিষেধ)।', answer: 'সুন্নত ও জরুরি' },
          { label: 'খ)', prompt: 'সুরা ফাতিহা কোন নামাজে পড়তে হয়? (সব নামাজে / শুধু ঈদে)', answer: 'সব নামাজে' },
          { label: 'গ)', prompt: 'বন্ধু বা সহপাঠীকে নাম নিয়ে ডাকা ভালো না খারাপ? (সুন্দর নামে / কটূনামে)', answer: 'সুন্দর নামে' },
          { label: 'ঘ)', prompt: 'অন্যের জিনিস যত্ন করে ফিরিয়ে দেওয়া ___ (আমানতদারিতা / খিয়ানত)।', answer: 'আমানতদারিতা' },
          { label: 'ঙ)', prompt: 'পবিত্রতা বজায় রাখলে শরীর-মন ___ থাকে (সুস্থ / অসুস্থ)।', answer: 'সুস্থ' },
        ],
      },
      {
        sl: '৪',
        title: 'ঘটনা / জীবনী / বর্ণনামূলক প্রশ্ন।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'রাখাল বালক ও দুধ বিক্রেতা মেয়ের সততার ঘটনা থেকে আমরা কী শিক্ষা পাই তা লেখ/বলো।', answer: 'মানুষ না দেখলেও আল্লাহ সব দেখেন; তাই গোপনেও কখনো ভেজাল বা অন্যায় কাজ করা উচিত নয়।' },
        ],
      },
    ],
  })),

  'হিন্দুধর্ম শিক্ষা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: 'ঈশ্বর বিশ্বাস, দেব-দেবী, ত্যাগ ও সত্যবাদিতা (২য় শ্রেণি)',
    duration: 'শ্রেণি পাঠদান চলাকালীন',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'এক কথায় উত্তর দাও।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'রামায়ণের প্রধান চরিত্র কে?', answer: 'শ্রীরামচন্দ্র।' },
          { label: 'খ)', prompt: 'গণেশ কার পুত্র?', answer: 'শিব ও দুর্গার।' },
          { label: 'গ)', prompt: 'সত্যবাদী রাজা হরিশ্চন্দ্র কেন বিখ্যাত?', answer: 'সত্য রক্ষার জন্য।' },
          { label: 'ঘ)', prompt: 'গুরুজনের আশীর্বাদ পেতে কী করতে হয়?', answer: 'বিনয়ের সাথে প্রণাম।' },
          { label: 'ঙ)', prompt: 'অহিংসা মানে কী?', answer: 'কাউকে কষ্ট বা হিংসা না করা।' },
        ],
      },
      {
        sl: '২',
        title: 'অসম্পূর্ণ বাক্য সম্পূর্ণ কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'পিতা-মাতার সেবা পরম ___।', answer: 'ধর্ম' },
          { label: 'খ)', prompt: 'ক্ষমা মহতের ___।', answer: 'গুণ' },
          { label: 'গ)', prompt: 'সততাই ___ পথ।', answer: 'সর্বোত্তম' },
          { label: 'ঘ)', prompt: 'নদী ও বৃক্ষ আমাদের ___ করে।', answer: 'উপকার' },
          { label: 'ঙ)', prompt: 'অহংকার পতনের ___।', answer: 'মূল' },
        ],
      },
      {
        sl: '৩',
        title: 'দুটি বিকল্প থেকে সঠিক উত্তর বাছাই কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'দরিদ্র ও অসহায় মানুষকে দান করা ___ (পুণ্য / পাপ)।', answer: 'পুণ্য' },
          { label: 'খ)', prompt: 'শ্রবণ কুমার কাকে তীর্থভ্রমণে নিয়ে গিয়েছিলেন? (অন্ধ পিতামাতাকে / বন্ধুকে)', answer: 'অন্ধ পিতামাতাকে' },
          { label: 'গ)', prompt: 'উপাসনার আগে শরীর ও মন ___ রাখতে হয় (শুদ্ধ / অপরিচ্ছন্ন)।', answer: 'শুদ্ধ' },
          { label: 'ঘ)', prompt: 'অন্যের ভালো দেখলে খুশি হওয়া ___ (সদাচার / ঈর্ষা)।', answer: 'সদাচার' },
          { label: 'ঙ)', prompt: 'সকল জীবের প্রতি ___ দেখাব (দয়া / নির্দয়তা)।', answer: 'দয়া' },
        ],
      },
      {
        sl: '৪',
        title: 'ঘটনা / জীবনী / বর্ণনামূলক প্রশ্ন।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'শ্রবণ কুমারের মাতৃভক্তি ও পিতৃভক্তির গল্পটি সংক্ষেপে বলো।', answer: 'শ্রবণ কুমার বাঁকের দুই পাশে ঝুড়িতে তাঁর অন্ধ পিতামাতাকে বসিয়ে কাঁধে করে তীর্থদর্শনে নিয়ে গিয়েছিলেন। তাঁর ভক্তি সবার আদর্শ।' },
        ],
      },
    ],
  })),

  'বৌদ্ধধর্ম শিক্ষা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: 'বুদ্ধ বন্দনা, পঞ্চশীল ও জাতকের গল্প (২য় শ্রেণি)',
    duration: 'শ্রেণি পাঠদান চলাকালীন',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'এক কথায় উত্তর দাও।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'বুদ্ধের পিতার নাম কী ছিল?', answer: 'রাজা শুদ্ধোধন।' },
          { label: 'খ)', prompt: 'বুদ্ধের মাতার নাম কী ছিল?', answer: 'রানী মহামায়া।' },
          { label: 'গ)', prompt: 'দান দিলে মনের কী গুণ বাড়ে?', answer: 'উদারতা ও করুণা।' },
          { label: 'ঘ)', prompt: 'পঞ্চশীলের দ্বিতীয় শীল কোনটি?', answer: 'অদত্ত বস্তু গ্রহণ না করা (চুরি না করা)।' },
          { label: 'ঙ)', prompt: 'কারা আমাদের প্রথম গুরু?', answer: 'মা-বাবা।' },
        ],
      },
      {
        sl: '২',
        title: 'শূন্যস্থান পূরণ কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'ধর্মং শরণং ___।', answer: 'গচ্ছামি' },
          { label: 'খ)', prompt: 'সব্বে সত্তা ___ ভবন্তু।', answer: 'সুখিতা' },
          { label: 'গ)', prompt: 'কথায় ও কাজে ___ বজায় রাখব।', answer: 'সততা' },
          { label: 'ঘ)', prompt: 'ক্রোধ মানুষের ___ নাশ করে।', answer: 'শান্তি' },
          { label: 'ঙ)', prompt: 'পবিত্র মনে ___ বন্দনা করতে হয়।', answer: 'বুদ্ধ' },
        ],
      },
      {
        sl: '৩',
        title: 'দুটি বিকল্প থেকে সঠিক উত্তর বাছাই কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'সব প্রাণীর সুখ কামনা করা কী? (মৈত্রী / লোভ)', answer: 'মৈত্রী' },
          { label: 'খ)', prompt: 'বৌদ্ধ ভিক্ষুদের কী বলে? (ভান্তে / পুরোহিত)', answer: 'ভান্তে' },
          { label: 'গ)', prompt: 'মিথ্যা বলা কোন শীলের পরিপন্থী? (চতুর্থ শীল / প্রথম শীল)', answer: 'চতুর্থ শীল' },
          { label: 'ঘ)', prompt: 'অতিথিকে আদর করা ___ (ভালো গুণ / দোষ)।', answer: 'ভালো গুণ' },
          { label: 'ঙ)', prompt: 'জীবে দয়া করা ___ কাজ (মহত / ক্ষতিকর)।', answer: 'মহত' },
        ],
      },
      {
        sl: '৪',
        title: 'ঘটনা / জীবনী / বর্ণনামূলক প্রশ্ন।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'সিদ্ধার্থ গৌতমের চারটি দৃশ্য দর্শন ও মানবপ্রেমের শিক্ষা ৫টি বাক্যে বলো।', answer: 'বৃদ্ধ, রোগী, মৃত ব্যক্তি ও সন্ন্যাসী দেখে সিদ্ধার্থ জীবনের দুঃখ বুঝতে পারেন এবং সকল মানুষের মুক্তির পথ খুঁজতে গিয়ে মহাপ্রজ্ঞা লাভ করেন।' },
        ],
      },
    ],
  })),

  'খ্রিষ্টধর্ম শিক্ষা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: 'নূহের নৌকা, দয়ালু শমরীয়, প্রভুর প্রার্থনা ও সদাচার (২য় শ্রেণি)',
    duration: 'শ্রেণি পাঠদান চলাকালীন',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'এক কথায় উত্তর দাও।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'মহাপ্লাবনের সময় কে বড়ো নৌকা তৈরি করেছিলেন?', answer: 'নূহ (নোয়া)।' },
          { label: 'খ)', prompt: 'আহত পথিককে কে সাহায্য করেছিলেন?', answer: 'দয়ালু শমরীয়।' },
          { label: 'গ)', prompt: 'যিশু খ্রিষ্ট কোন নদীর তীরে শিক্ষা দিতেন?', answer: 'গালিলী / যর্দন।' },
          { label: 'ঘ)', prompt: 'প্রার্থনার শেষে আমরা কী বলি?', answer: 'আমেন।' },
          { label: 'ঙ)', prompt: 'ঈশ্বরের দশ আজ্ঞায় পিতা-মাতাকে কী করতে বলা হয়েছে?', answer: 'সম্মান করতে।' },
        ],
      },
      {
        sl: '২',
        title: 'শূন্যস্থান পূরণ কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'ঈশ্বরই একমাত্র ___।', answer: 'প্রেম ও মঙ্গলময়' },
          { label: 'খ)', prompt: 'সকল মানুষের সাথে ___ বসবাস করব।', answer: 'শান্তিতে' },
          { label: 'গ)', prompt: 'যিশু খ্রিষ্টের শিষ্য ছিল ___ জন।', answer: '১২' },
          { label: 'ঘ)', prompt: 'লোভ ও হিংসা করা ___।', answer: 'পাপ' },
          { label: 'ঙ)', prompt: 'অসুস্থ ও দুঃখী মানুষের ___ করা উচিত।', answer: 'সেবা' },
        ],
      },
      {
        sl: '৩',
        title: 'দুটি বিকল্প থেকে সঠিক উত্তর বাছাই কর।',
        marksLabel: '১×৫=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'নূহের নৌকায় কী কী ছিল? (মানুষ ও জোড়ায় জোড়ায় প্রাণী / শুধু স্বর্ণ)', answer: 'মানুষ ও জোড়ায় জোড়ায় প্রাণী' },
          { label: 'খ)', prompt: 'কে প্রকৃত প্রতিবেশী? (যে বিপদে সাহায্য করে / যে পালিয়ে যায়)', answer: 'যে বিপদে সাহায্য করে' },
          { label: 'গ)', prompt: 'গির্জায় আমরা কী করি? (প্রার্থনা ও স্তুতি / ঝগড়া)', answer: 'প্রার্থনা ও স্তুতি' },
          { label: 'ঘ)', prompt: 'বড়োদের সম্মান করা ___ (আবশ্যক / ঐচ্ছিক)।', answer: 'আবশ্যক' },
          { label: 'ঙ)', prompt: 'সকল জীবের প্রতি যত্ন নেওয়া ভালো কাজ — (হ্যাঁ / না)।', answer: 'হ্যাঁ' },
        ],
      },
      {
        sl: '৪',
        title: 'ঘটনা / জীবনী / বর্ণনামূলক প্রশ্ন।',
        marksLabel: '৫×১=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'দয়ালু শমরীয়ের উপদেশমূলক গল্পটি থেকে আমরা কী শিখতে পারি তা ৫টি বাক্যে লেখ/বলো।', answer: 'জাতি-ধর্ম নির্বিশেষে বিপদে পড়া যেকোনো মানুষকে সাহায্য করাই সত্যিকারের মনুষ্যত্ব ও ঈশ্বরপ্রেম।' },
        ],
      },
    ],
  })),

  // =========================================================================
  // ৯–১০. ২য় শ্রেণির শিল্পকলা ও স্বাস্থ্য শিক্ষা (২০ নম্বর · ৫ সেট করে)
  // =========================================================================
  'শিল্পকলা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: 'দৃশ্য অঙ্কন ও প্যাস্টেল রঙ, পরিত্যক্ত উপকরণে শিল্পকর্ম, সংগীত, নৃত্য ও পেশাজীবী চরিত্রাভিনয়',
    duration: 'দলগত ও একক ব্যবহারিক প্রদর্শনী',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'চারু ও কারুকলা (৩ + ২ = ৫)',
        marksLabel: '৩+২=৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'পারিপার্শ্বিক প্রকৃতিকে কল্পনা করে জল রঙ/প্যাস্টেল রঙে একটি প্রাকৃতিক দৃশ্য অঙ্কন কর। (৩)', answer: 'গ্রামীণ প্রকৃতি/নদী/গাছপালার সুন্দর অঙ্কন ও রঙ মিশ্রণ।' },
          { label: 'খ)', prompt: 'পরিত্যক্ত উপকরণ (কাগজ/পাতা/বোতল) দিয়ে একটি শিল্পকর্ম বা ফুলদানি তৈরি কর। (২)', answer: 'পুনর্ব্যবহৃত সামগ্রীতে সৃজনশীল কারুকাজ।' },
        ],
      },
      {
        sl: '২',
        title: 'সংগীত পরিবেশনা।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: '"কলকল ছলছল নদী করে টলমল" অথবা নির্ধারিত দেশের গান সুরে ও তালে গেয়ে শোনাও।', answer: 'শুদ্ধ উচ্চারণ ও তাল-সুরে পরিবেশনা।' },
        ],
      },
      {
        sl: '৩',
        title: 'নৃত্য পরিবেশনা।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: '"কলকল ছলছল নদী করে টলমল" গানটির সাথে নদীর ঢেউয়ের ছন্দে নৃত্যভঙ্গি করে দেখাও।', answer: 'হাত-পায়ের ছন্দময় ঢেউ-ভঙ্গি প্রদর্শন।' },
        ],
      },
      {
        sl: '৪',
        title: 'নাট্যকলা: চরিত্রাভিনয়।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'কৃষক, জেলে, মাঝি, গৃহবধূ বা দাদী — যে কোনো একটি চরিত্র অভিনয় করে দেখাও।', answer: 'নির্বাচিত পেশা/চরিত্রের স্বাভাবিক ভঙ্গি ও সংলাপ।' },
        ],
      },
    ],
  })),

  'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => ({
    setNumber: num as 1 | 2 | 3 | 4 | 5,
    setTitle: num <= 3 ? `ক্লাস টেস্ট সেট–${['১', '২', '৩'][num - 1]} (${num === 1 ? '১ম' : num === 2 ? '২য়' : '৩য়'} প্রান্তিক)` : `ক্লাস টেস্ট সেট–${num === 4 ? '৪' : '৫'} (সমন্বিত)`,
    termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
    syllabusScope: 'স্বাস্থ্যবিধি, নিরাপদ পানি, পুষ্টিকর খাবার, শরীরচর্চা ও সহপাঠীকে সহায়তা',
    duration: 'মৌখিক ও ব্যবহারিক প্রদর্শনী',
    fullMarks: 20,
    isClassTest: true,
    sections: [
      {
        sl: '১',
        title: 'মৌখিক (এক কথায় উত্তর ও সত্য/মিথ্যা)।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'কখন কখন সাবান দিয়ে হাত ধোয়া উচিত?', answer: 'খাওয়ার আগে, শৌচাগারের পর ও খেলাধুলার পর।' },
          { label: 'খ)', prompt: 'পচা বা বাসি খাবার খেলে পেটের অসুখ হয় — সত্য না মিথ্যা?', answer: 'সত্য।' },
          { label: 'গ)', prompt: 'পুকুরের অপরিষ্কার পানি পান করা নিরাপদ — সত্য না মিথ্যা?', answer: 'মিথ্যা।' },
          { label: 'ঘ)', prompt: 'শরীর সুস্থ রাখতে প্রতিদিন কী করা দরকার?', answer: 'সুষম খাবার, বিশ্রাম ও খেলাধুলা।' },
          { label: 'ঙ)', prompt: 'নখ বড়ো হলে কী করতে হয়?', answer: 'নিয়মিত কেটে পরিষ্কার রাখতে হয়।' },
        ],
      },
      {
        sl: '২',
        title: 'ব্যবহারিক প্রদর্শন।',
        marksLabel: '১০',
        marks: 10,
        items: [
          { label: 'ক)', prompt: 'সাবান-পানিতে হাত ধোয়ার সব ধাপ প্রদর্শন কর।', answer: '৬ ধাপে পূর্ণ হাত পরিষ্কার করা।' },
          { label: 'খ)', prompt: 'জিগজ্যাগ দৌড় ও লাইন ধরে দাঁড়িয়ে সহজ শরীরচর্চা দেখাও।', answer: 'শৃঙ্খলাবদ্ধ শরীরচর্চা প্রদর্শন।' },
          { label: 'গ)', prompt: 'পানির উৎস কার্ড থেকে নিরাপদ উৎস বেছে দেখাও।', answer: 'গভীর নলকূপ বা সবুজ রঙ চিহ্নিত নলকূপ।' },
        ],
      },
      {
        sl: '৩',
        title: 'মৌখিক ব্যাখ্যামূলক ও ব্যবহারিক।',
        marksLabel: '৫',
        marks: 5,
        items: [
          { label: 'ক)', prompt: 'বিশেষ চাহিদাসম্পন্ন বা অসুস্থ সহপাঠীকে খেলা ও চলাফেরায় কীভাবে সাহায্য করবে তা দেখাও ও বলো।', answer: 'হাত ধরে সহায়তা করা ও বন্ধুত্বপূর্ণ সুযোগ করে দেওয়া।' },
          { label: 'খ)', prompt: 'দাঁত পরিষ্কার রাখার সঠিক পদ্ধতি ও সামগ্রী দেখিয়ে বলো।', answer: 'ব্রাশ ও পেস্ট ব্যবহার করে সকালে ও রাতে দাঁত মাজা।' },
        ],
      },
    ],
  })),
};

export default CLASS_2_SAMPLE_SETS;
