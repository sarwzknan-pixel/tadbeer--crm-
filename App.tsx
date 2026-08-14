import React, { useState, useEffect, useRef } from 'react';
import {
  Users, LayoutGrid, CheckCircle2, Sparkles, BarChart3, Shield,
  ArrowLeft, Star, MessageCircle, Zap, Clock, TrendingUp,
  Building2, ChevronDown, Copy, Check, Mail, Phone, Menu, X,
  Play, Layers, FileSpreadsheet, Globe, Lock, Smartphone,
  GripVertical
} from 'lucide-react';

// --- Types ---
type Deal = {
  id: string;
  company: string;
  value: number;
  owner: string;
  days: number;
  color: string;
};

type Column = {
  id: string;
  title: string;
  deals: Deal[];
};

// --- Data ---
const initialColumns: Column[] = [
  {
    id: 'new',
    title: 'جديد',
    deals: [
      { id: '1', company: 'مجموعة الأفق التجارية', value: 15000, owner: 'س', color: '#3B82F6' },
      { id: '2', company: 'شركة نماء التقنية', value: 22000, owner: 'م', color: '#8B5CF6' },
      { id: '3', company: 'مؤسسة الريادة', value: 8500, owner: 'ع', color: '#06B6D4' },
    ] as any,
  },
  {
    id: 'contact',
    title: 'قيد التواصل',
    deals: [
      { id: '4', company: 'مكتب الصفوة للاستشارات', value: 12000, owner: 'أ', color: '#F59E0B' },
      { id: '5', company: 'شركة مدار', value: 18500, owner: 'س', color: '#10B981' },
    ] as any,
  },
  {
    id: 'negotiation',
    title: 'تفاوض',
    deals: [
      { id: '6', company: 'مجموعة النخبة', value: 35000, owner: 'م', color: '#EF4444' },
      { id: '7', company: 'الخليج للتوريدات', value: 9500, owner: 'ع', color: '#6366F1' },
    ] as any,
  },
  {
    id: 'closed',
    title: 'تم الإغلاق',
    deals: [
      { id: '8', company: 'شركة الرؤية المتقدمة', value: 28000, owner: 'س', color: '#D4AF37' },
    ] as any,
  },
];

const features = [
  { icon: Users, title: 'سجل عملاء منظم', desc: 'كل بيانات عملائك في مكان واحد. تاريخ التواصل، الملفات، والملاحظات مرتبة تلقائياً.', accent: 'bg-blue-50' },
  { icon: LayoutGrid, title: 'صفقات على لوحة Kanban', desc: 'اسحب وأفلت الصفقات بين المراحل. رؤية واضحة لمسار كل صفقة حتى الإغلاق.', accent: 'bg-indigo-50' },
  { icon: CheckCircle2, title: 'مهام لا تُنسى', desc: 'تذكير تلقائي بالمتابعات والاجتماعات. لن تفوت فرصة بيع مرة أخرى.', accent: 'bg-emerald-50' },
  { icon: Sparkles, title: 'مساعد تدبير AI', desc: 'يكتب رسائل واتساب احترافية، يلخص المكالمات، ويقترح خطواتك القادمة بذكاء.', accent: 'bg-amber-50', highlight: true },
  { icon: BarChart3, title: 'لوحة مؤشرات فورية', desc: 'اعرف أداء فريقك لحظياً. تقارير المبيعات، التوقعات، ومعدل الإغلاق.', accent: 'bg-violet-50' },
  { icon: Shield, title: 'بياناتك محمية', desc: 'تشفير عسكري AES-256، نسخ احتياطي يومي، وامتثال كامل لمعايير السعودية.', accent: 'bg-slate-50' },
];

const testimonials = [
  { name: 'عبدالله القحطاني', role: 'مدير المبيعات - الرياض', company: 'شركة نما', text: 'وفّرنا 12 ساعة أسبوعياً. لوحة الصفقات غيّرت طريقة عملنا تماماً. الفريق أصبح يرى كل شيء بوضوح.', rating: 5 },
  { name: 'سارة البلوشي', role: 'مؤسسة - دبي', company: 'بلوم للتقنية', text: 'مساعد الواتساب لحاله يستاهل الاشتراك. أكتب رسالة احترافية في ثوانٍ بدل ما أجلس أفكر 10 دقائق.', rating: 5 },
  { name: 'أحمد الصبري', role: 'مدير تطوير أعمال - صنعاء', company: 'مدار بزنس', text: 'كنت أستخدم الإكسل وضايع. الآن كل عميل له قصة واضحة وأعرف بالضبط متى أتابعه.', rating: 5 },
];

const faqs = [
  { q: 'هل بياناتي آمنة ومحمية؟', a: 'نعم، نستخدم تشفير AES-256 من الدرجة العسكرية، خوادم في السعودية والإمارات، نسخ احتياطي يومي مشفر، ونلتزم بمعايير هيئة البيانات السعودية. بياناتك لا تخرج أبداً من المنطقة.' },
  { q: 'هل يدعم اللغة الإنجليزية؟', a: 'الواجهة عربية 100% حالياً ومصممة للسوق الخليجي، لكن جميع البيانات والتقارير يمكن تصديرها بالإنجليزية. الإصدار الإنجليزي الكامل قادم في الربع الثاني 2026.' },
  { q: 'كيف أنقل بياناتي من Excel أو Google Sheets؟', a: 'بضغطة واحدة. ارفع ملف Excel وسنستورد العملاء، الصفقات، والمهام تلقائياً مع اكتشاف الأعمدة بذكاء. لدينا أيضاً استيراد من HubSpot و Zoho.' },
  { q: 'هل يعمل بدون إنترنت؟', a: 'تطبيق الجوال يعمل Offline ويزامن عند الاتصال. نسخة الويب تحتاج إنترنت لكنها خفيفة جداً وتعمل حتى على اتصال ضعيف (أقل من 50KB تحميل أولي).' },
  { q: 'كم يستغرق إعداد الحساب؟', a: '45 ثانية حرفياً. سجل بإيميلك، اختر اسم شركتك، وستكون داخل لوحة التحكم. لدينا فيديو ترحيبي 90 ثانية يشرح كل شيء.' },
  { q: 'هل يمكنني إلغاء الاشتراك في أي وقت؟', a: 'نعم، بدون شروط أو رسوم خفية. يمكنك تصدير جميع بياناتك بضغطة واحدة قبل الإلغاء. نحتفظ بنسختك لمدة 30 يوم بعد الإلغاء.' },
  { q: 'هل تقدمون تدريب للفريق؟', a: 'باقة النمو وما فوق تتضمن جلسة تدريب مباشرة 45 دقيقة مع خبير تدبير. بالإضافة لمكتبة فيديوهات قصيرة ودعم واتساب خلال ساعات العمل.' },
  { q: 'ما الفرق بين تدبير والأنظمة الأخرى؟', a: 'صُممنا للسعودية والخليج من الصفر: واجهة عربية سريعة، تسعير بالريال، تكامل واتساب حقيقي، ودعم يفهم سوقك. لسنا نسخة مترجمة من نظام أمريكي.' },
];

function App() {
  const [columns, setColumns] = useState<Column[]>(() => initialColumns.map(c => ({ ...c, deals: c.deals.map((d: any) => ({ ...d, days: Math.floor(Math.random() * 12) + 1 })) })));
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [clientStatus, setClientStatus] = useState('عميل متردد');
  const [clientName, setClientName] = useState('أحمد');
  const [tone, setTone] = useState('ودود');
  const [generatedMsg, setGeneratedMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [toast, setToast] = useState<string>('');
  const heroRef = useRef<HTMLDivElement>(null);

  // scroll listener for navbar blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(''), 3000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  // generate message logic
  const generateMessage = () => {
    setIsTyping(true);
    setGeneratedMsg('');
    setTimeout(() => {
      let msg = '';
      const namePart = clientName ? `أ. ${clientName}` : 'أستاذي العزيز';
      if (clientStatus === 'عميل جديد') {
        if (tone === 'ودود') msg = `أهلاً ${namePart} 👋\n\nسعيد جداً بتواصلك معنا في تدبير. حاب أساعدك تبدأ رحلتك معنا.\n\nهل يناسبك مكالمة سريعة 10 دقائق غداً نستعرض فيها كيف نقدر نساعد ${clientName ? 'شركتكم' : 'فريقك'}؟\n\nبانتظار ردك 🌟`;
        else if (tone === 'احترافي') msg = `السلام عليكم ${namePart}،\n\nنشكر اهتمامكم بخدمات تدبير لإدارة علاقات العملاء.\n\nنود تحديد موعد لعرض توضيحي سريع (15 دقيقة) لاستعراض كيف يمكن لتدبير تنظيم عمليات المبيعات لديكم ورفع الكفاءة.\n\nهل يناسبكم يوم غد الساعة 11 صباحاً؟\n\nمع خالص التحية،\nفريق تدبير`;
        else msg = `مرحباً ${namePart}،\n\nلاحظت اهتمامك بتدبير - وهذا قرار ذكي. الشركات التي تستخدم تدبير توفر 10 ساعات أسبوعياً لفريق المبيعات.\n\nخليني أريك في 10 دقائق كيف ممكن تضاعف صفقاتك المغلقة الشهر القادم.\n\nمتى يناسبك؟`;
      } else if (clientStatus === 'عميل متردد') {
        if (tone === 'ودود') msg = `أهلاً ${namePart}، أعلم أن القرار يحتاج تفكير وهذا شيء أقدره جداً 🙏\n\nكثير من عملائنا كانوا بنفس التردد، واليوم يقولون: ليتني بدأت أبكر.\n\nما رأيك نجرب 14 يوم مجاناً بدون أي التزام؟ إذا ما أعجبك، نلغي بدون أي سؤال.\n\nأنا معك خطوة بخطوة 💛`;
        else if (tone === 'احترافي') msg = `مرحباً ${namePart}،\n\nأتفهم تماماً حاجتك للمزيد من الوقت للتقييم.\n\nاقتراحي: نبدأ بفترة تجريبية مجانية لمدة 14 يوم مع دعم مباشر من مدير حساب مخصص. ستتمكن من تقييم النظام على بياناتك الفعلية.\n\nهل نحدد موعداً للبدء الأسبوع القادم؟`;
        else msg = `${namePart}، التردد طبيعي، لكن الفرصة لا تنتظر.\n\nعرضنا التجريبي ينتهي الخميس، وبعده سيعود السعر الأصلي. الشركات التي بدأت معنا الشهر الماضي أغلقت 23% صفقات أكثر.\n\nهل نحجز مكانك الآن قبل ارتفاع السعر؟`;
      } else if (clientStatus === 'متابعة بعد عرض سعر') {
        if (tone === 'ودود') msg = `هلا ${namePart} 🌟\n\nأرسلت لك عرض السعر قبل يومين، حبيت أتأكد وصلك كل شيء واضح؟\n\nإذا عندك أي استفسار عن الباقات أو الميزات، أنا موجود.\n\nنقدر أيضاً نعدّل العرض ليناسب ميزانيتكم الحالية - خبرني وش اللي يناسبك؟`;
        else if (tone === 'احترافي') msg = `السلام عليكم ${namePart}،\n\nبالإشارة إلى عرض السعر المرسل بتاريخ الأمس، نود التأكد من وصوله ووضوح بنوده.\n\nنحن على استعداد لتقديم توضيح إضافي أو عقد اجتماع لمناقشة التفاصيل الفنية والمالية.\n\nبانتظار توجيهكم الكريم.`;
        else msg = `${namePart}، عرض السعر الذي أرسلته لك يوفر 20% إذا تم التأكيد هذا الأسبوع.\n\nكثير من العملاء يستفيدون من هذا الخصم للبدء بباقة النمو بدلاً من المجانية.\n\nهل نثبت لك السعر المخفض؟`;
      } else {
        // غاضب
        if (tone === 'ودود') msg = `${namePart}، أولاً أعتذر من القلب عن أي إزعاج حصل 🙏\n\nأتفهم تماماً استياءك وهذا حقك. أنا هنا شخصياً لحل الموضوع بأسرع وقت.\n\nهل تسمح لي بمكالمة 5 دقائق اليوم أستمع لك وأصحح الخطأ فوراً؟\n\nرضاك أهم من أي شيء عندنا.`;
        else if (tone === 'احترافي') msg = `أستاذ ${namePart} المحترم،\n\nنعتذر بشدة عن التجربة غير المرضية. تم تصعيد ملاحظتكم للإدارة وسيتم التواصل معكم خلال ساعتين كحد أقصى.\n\nنلتزم بحل المشكلة وتعويضكم بما يليق. نشكر تفهمكم.`;
        else msg = `${namePart}، أتحمل المسؤولية كاملة وأريد تصحيح الخطأ الآن.\n\nسأقوم شخصياً بمتابعة حالتك وإعطائك شهر مجاني + مدير حساب مخصص.\n\nهل تمنحنا فرصة أخيرة لإثبات جودة تدبير؟`;
      }
      setGeneratedMsg(msg);
      setIsTyping(false);
    }, 800);
  };

  useEffect(() => {
    generateMessage();
  }, [clientStatus, tone]);

  // initial generation
  useEffect(() => {
    generateMessage();
  }, []);

  const totalPipeline = columns.reduce((sum, col) => sum + col.deals.reduce((s, d) => s + d.value, 0), 0);

  const handleDragStart = (id: string) => setDraggedId(id);
  const handleDrop = (targetColId: string) => {
    if (!draggedId) return;
    let sourceColId = '';
    let dealToMove: Deal | null = null;
    columns.forEach(col => {
      const found = col.deals.find(d => d.id === draggedId);
      if (found) { sourceColId = col.id; dealToMove = found; }
    });
    if (!dealToMove || sourceColId === targetColId) { setDraggedId(null); return; }
    setColumns(prev => prev.map(col => {
      if (col.id === sourceColId) return { ...col, deals: col.deals.filter(d => d.id !== draggedId) };
      if (col.id === targetColId) return { ...col, deals: [...col.deals, dealToMove!] };
      return col;
    }));
    setDraggedId(null);
  };

  const moveToNext = (dealId: string) => {
    const order = ['new', 'contact', 'negotiation', 'closed'];
    let currentIdx = -1;
    let deal: Deal | null = null;
    columns.forEach((col, idx) => {
      const f = col.deals.find(d => d.id === dealId);
      if (f) { currentIdx = idx; deal = f; }
    });
    if (currentIdx === -1 || currentIdx === order.length - 1) return;
    const nextId = order[currentIdx + 1];
    setColumns(prev => prev.map(col => {
      if (col.id === order[currentIdx]) return { ...col, deals: col.deals.filter(d => d.id !== dealId) };
      if (col.id === nextId) return { ...col, deals: [...col.deals, deal!] };
      return col;
    }));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) { setEmailError('الرجاء إدخال بريد إلكتروني صحيح'); return; }
    setEmailError('');
    // show local success
    setToast(`تم! أرسلنا رابط الإعداد إلى ${email}`);
    setEmail('');
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenu(false);
    // update hash for visibility feedback
    try { history.replaceState(null, '', `#${id}`); } catch {}
    setToast(`الانتقال إلى ${id === 'features' ? 'المميزات' : id === 'how' ? 'كيف يعمل' : id === 'pricing' ? 'الأسعار' : id === 'faq' ? 'الأسئلة' : id}`);
  };

  const formatSAR = (n: number) => new Intl.NumberFormat('ar-SA').format(n) + ' ر.س';

  return (
    <div dir="rtl" className="min-h-screen bg-[#FCFCF9] text-slate-900 antialiased selection:bg-[#F5D76E]/50" style={{ fontFamily: "'IBM Plex Sans Arabic', Tajawal, Cairo, system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');
        *{font-family:'IBM Plex Sans Arabic', Tajawal, Cairo, system-ui, sans-serif}
        ::-webkit-scrollbar{width:6px;height:6px}
        ::-webkit-scrollbar-thumb{background:#D4AF37;border-radius:999px}
      `}</style>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl bg-[#0F1E3D] text-white text-[13px] font-medium shadow-[0_16px_40px_rgba(0,0,0,0.3)] border border-white/10 flex items-center gap-2 animate-[slideUp_0.3s_ease]">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
          {toast}
        </div>
      )}

      {/* NAVBAR */}
      <nav className={`fixed top-0 inset-x-0 z-50 border-b transition-all ${scrolled ? 'bg-white/90 backdrop-blur-xl border-slate-200/60 shadow-[0_8px_32px_-12px_rgba(15,30,61,0.15)]' : 'bg-white/70 backdrop-blur-md border-slate-200/40'}`}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#0F1E3D] flex items-center justify-center relative">
                <span className="text-white font-bold text-[16px]">ت</span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#D4AF37] rounded-full border-2 border-white" />
              </div>
              <span className="font-bold text-[20px] tracking-tight text-[#0F1E3D]">تدبير</span>
            </div>
            <div className="hidden md:flex items-center gap-7 text-[14px] font-medium text-slate-600">
              <button onClick={() => scrollTo('features')} data-active={activeSection==='features'} className={`transition px-2 py-1 rounded-lg ${activeSection==='features' ? 'bg-slate-100 text-[#0F1E3D]' : 'hover:text-[#0F1E3D] hover:bg-slate-50'}`}>المميزات</button>
              <button onClick={() => scrollTo('how')} data-active={activeSection==='how'} className={`transition px-2 py-1 rounded-lg ${activeSection==='how' ? 'bg-slate-100 text-[#0F1E3D]' : 'hover:text-[#0F1E3D] hover:bg-slate-50'}`}>كيف يعمل</button>
              <button onClick={() => scrollTo('pricing')} data-active={activeSection==='pricing'} className={`transition px-2 py-1 rounded-lg ${activeSection==='pricing' ? 'bg-slate-100 text-[#0F1E3D]' : 'hover:text-[#0F1E3D] hover:bg-slate-50'}`}>الأسعار</button>
              <button onClick={() => scrollTo('faq')} data-active={activeSection==='faq'} className={`transition px-2 py-1 rounded-lg ${activeSection==='faq' ? 'bg-slate-100 text-[#0F1E3D]' : 'hover:text-[#0F1E3D] hover:bg-slate-50'}`}>الأسئلة</button>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => setToast('تسجيل الدخول - سيتم فتح لوحة التحكم قريباً. جرّب النسخة المجانية الآن!')} className="px-4 py-2 rounded-xl text-[14px] font-medium text-slate-700 hover:bg-slate-100 transition">دخول</button>
            <button onClick={() => scrollTo('final')} className="px-5 py-2.5 rounded-xl bg-[#0F1E3D] text-white text-[14px] font-semibold hover:bg-[#1E3A8A] transition shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_4px_12px_rgba(15,30,61,0.25)]">ابدأ مجاناً</button>
          </div>
          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
            {mobileMenu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-slate-200 px-5 py-5 space-y-4 shadow-xl">
            <button onClick={() => scrollTo('features')} className={`block w-full text-right py-2 px-3 rounded-xl ${activeSection==='features'?'bg-slate-100':''}`}>المميزات</button>
            <button onClick={() => scrollTo('how')} className={`block w-full text-right py-2 px-3 rounded-xl ${activeSection==='how'?'bg-slate-100':''}`}>كيف يعمل</button>
            <button onClick={() => scrollTo('pricing')} className={`block w-full text-right py-2 px-3 rounded-xl ${activeSection==='pricing'?'bg-slate-100':''}`}>الأسعار</button>
            <button onClick={() => scrollTo('faq')} className={`block w-full text-right py-2 px-3 rounded-xl ${activeSection==='faq'?'bg-slate-100':''}`}>الأسئلة</button>
            <div className="pt-3 flex gap-3">
              <button onClick={() => scrollTo('final')} className="flex-1 py-2.5 rounded-xl bg-[#0F1E3D] text-white font-semibold">ابدأ مجاناً</button>
              <button onClick={() => setToast('تسجيل الدخول قادم قريباً')} className="flex-1 py-2.5 rounded-xl border border-slate-200">دخول</button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#0F1E3D] pt-[88px]">
        {/* glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[min(1200px,150vw)] h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.18)_0%,_rgba(30,58,138,0.22)_35%,_transparent_70%)]" />
          <div className="absolute top-[20%] right-[5%] w-[min(400px,80vw)] h-[400px] bg-[#D4AF37]/10 blur-[80px] rounded-full" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_transparent_0%,_rgba(15,30,61,0.6)_100%)]" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-10 md:pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-[#D4AF37]/30 text-[12px] font-medium text-[#F5D76E] backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5D76E] animate-pulse" />
            جديد: مساعد AI يكتب رسائل الواتساب
          </div>

          <h1 className="mt-7 text-[32px] md:text-[56px] leading-[1.1] font-bold tracking-tight text-white max-w-[760px] mx-auto">
            أدر عملاءك وصفقاتك بذكاء،
            <span className="block bg-gradient-to-l from-[#F5D76E] to-[#D4AF37] bg-clip-text text-transparent">من مكان واحد</span>
          </h1>

          <p className="mt-5 text-[16px] md:text-[18px] leading-[1.7] text-white/70 max-w-[620px] mx-auto">
            تدبير يجمع سجل العملاء، لوحة صفقات Kanban، والمهام اليومية في واجهة عربية سريعة. وفّر <span className="text-white font-semibold">10 ساعات أسبوعياً</span> لفريق المبيعات.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[520px] sm:max-w-none mx-auto">
            <button onClick={() => scrollTo('final')} className="group w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#D4AF37] text-[#0F1E3D] font-bold text-[15px] shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_12px_24px_rgba(212,175,55,0.35)] hover:bg-[#F5D76E] transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
              ابدأ مجاناً - بدون بطاقة
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button onClick={() => setToast('سيتم تشغيل فيديو الديمو 90 ثانية قريباً')} className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white font-medium text-[15px] backdrop-blur hover:bg-white/15 transition flex items-center justify-center gap-2">
              <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center"><Play size={14} className="text-[#0F1E3D] fill-[#0F1E3D] ml-[-1px]" /></span>
              شاهد الديمو 90 ثانية
            </button>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-[13px] text-white/60 max-w-[760px] mx-auto">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2 space-x-reverse">
                {[1, 2, 3].map(i => <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 border-2 border-[#0F1E3D] flex items-center justify-center text-[11px] text-white font-bold">{['س','م','ع'][i-1]}</div>)}
              </div>
              <span>موثوق من +320 فريق مبيعات في السعودية والإمارات واليمن</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <div className="flex"><Star size={14} className="fill-[#F5D76E] text-[#F5D76E]" /><Star size={14} className="fill-[#F5D76E] text-[#F5D76E]" /><Star size={14} className="fill-[#F5D76E] text-[#F5D76E]" /><Star size={14} className="fill-[#F5D76E] text-[#F5D76E]" /><Star size={14} className="fill-[#F5D76E] text-[#F5D76E]" /></div>
              <span className="text-white font-semibold">4.9/5</span>
              <span>من 187 تقييم</span>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="mt-14 md:mt-20 relative mx-auto max-w-[1080px] w-full">
            <div className="absolute -inset-6 bg-gradient-to-b from-[#D4AF37]/20 to-transparent blur-[50px] rounded-[32px]" />
            <div className="relative rounded-[20px] md:rounded-[28px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-2 md:p-3 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="rounded-[16px] md:rounded-[20px] overflow-hidden bg-[#F8FAFC] border border-slate-200 max-w-full">
                {/* top bar */}
                <div className="h-[52px] bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-5">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-[#FF5F56]" /><span className="w-3 h-3 rounded-full bg-[#FFBD2E]" /><span className="w-3 h-3 rounded-full bg-[#27CA3F]" /></div>
                    <div className="hidden md:flex items-center gap-2 text-[12px] text-slate-500"><div className="w-px h-4 bg-slate-200" /> app.tadbeer.sa</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] text-amber-700 font-medium"><Sparkles size={12} /> مساعد تدبير يقترح متابعة</div>
                    <div className="w-7 h-7 rounded-full bg-[#0F1E3D] text-white flex items-center justify-center text-[11px] font-bold">س</div>
                  </div>
                </div>
                <div className="flex">
                  {/* sidebar */}
                  <div className="hidden md:flex w-[200px] bg-white border-l border-slate-100 p-3 flex-col gap-1 shrink-0">
                    {[
                      { icon: LayoutGrid, label: 'لوحة التحكم', active: true },
                      { icon: Users, label: 'العملاء', count: '342' },
                      { icon: Layers, label: 'الصفقات', count: '48' },
                      { icon: CheckCircle2, label: 'المهام', count: '12' },
                      { icon: BarChart3, label: 'التقارير' },
                    ].map(item => (
                      <div key={item.label} className={`flex items-center justify-between px-3 py-2 rounded-xl text-[13px] ${item.active ? 'bg-[#0F1E3D] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                        <div className="flex items-center gap-2.5"><item.icon size={16} /> {item.label}</div>
                        {item.count && <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${item.active ? 'bg-white/20' : 'bg-slate-100'}`}>{item.count}</span>}
                      </div>
                    ))}
                    <div className="mt-auto p-3 rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-[#1E3A8A] text-white">
                      <div className="text-[12px] font-semibold flex items-center gap-1.5"><Zap size={12} className="text-[#F5D76E]" /> ترقية للاحترافي</div>
                      <div className="text-[11px] text-white/70 mt-1 leading-5">احصل على AI و API غير محدود</div>
                      <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden"><div className="h-full w-[72%] bg-[#D4AF37] rounded-full" /></div>
                    </div>
                  </div>
                  {/* kanban mini */}
                  <div className="flex-1 p-3 md:p-4 bg-[#F8FAFC] overflow-x-auto max-w-full">
                    <div className="flex gap-3 min-w-[640px] md:min-w-[720px]">
                      {[
                        { title: 'جديد', count: 8, color: 'bg-blue-500' },
                        { title: 'تواصل', count: 5, color: 'bg-amber-500' },
                        { title: 'تفاوض', count: 4, color: 'bg-violet-500' },
                        { title: 'مغلق', count: 12, color: 'bg-emerald-500' },
                      ].map(col => (
                        <div key={col.title} className="flex-1 min-w-[160px] rounded-2xl bg-white border border-slate-200 p-2.5">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 text-[12px] font-semibold"><span className={`w-2 h-2 rounded-full ${col.color}`} /> {col.title}</div>
                            <span className="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded-full">{col.count}</span>
                          </div>
                          <div className="space-y-2">
                            {[1, 2].map(i => (
                              <div key={i} className="rounded-xl border border-slate-100 p-2.5 bg-white shadow-sm">
                                <div className="text-[11px] font-semibold truncate">{['شركة الأفق','مجموعة مدار'][i-1]}</div>
                                <div className="mt-1.5 flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#0F1E3D]">{i === 1 ? '15,000' : '28,000'} ر.س</span>
                                  <span className="w-5 h-5 rounded-full bg-slate-100 text-[10px] flex items-center justify-center">س</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* bottom metrics */}
                    <div className="mt-4 grid grid-cols-3 gap-3 min-w-[640px] md:min-w-[720px]">
                      {[
                        { label: 'إجمالي الصفقات', value: '87,500 ر.س', trend: '+12%' },
                        { label: 'معدل الإغلاق', value: '34%', trend: '+4%' },
                        { label: 'متوسط الدورة', value: '18 يوم', trend: '-2 يوم' },
                      ].map(k => (
                        <div key={k.label} className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between">
                          <div><div className="text-[10px] text-slate-500">{k.label}</div><div className="text-[13px] font-bold">{k.value}</div></div>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">{k.trend}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <section className="border-y border-slate-200/70 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-7 md:py-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-[13px] font-medium text-slate-500 whitespace-nowrap">شركات تثق بتدبير</div>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-60">
            {['الريادة القابضة','نما للتقنية','مدار الأعمال','الصفوة','أفق'].map(name => (
              <div key={name} className="flex items-center gap-2 text-[14px] font-bold text-slate-700">
                <Building2 size={16} className="text-slate-400" /> {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section id="how" className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-start max-w-full">
          <div>
            <div className="inline-flex px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[11px] font-semibold text-red-700">المشكلة التي نحلها</div>
            <h2 className="mt-4 text-[28px] md:text-[36px] font-bold leading-[1.2] text-[#0F1E3D]">المبيعات تضيع بين الواتساب والإكسل</h2>
            <div className="mt-8 space-y-5">
              {[
                { t: 'عملاء يضيعون في الواتساب', d: 'محادثات مشتتة، لا سجل مركزي، وفريقك ينسى المتابعة', icon: MessageCircle },
                { t: 'صفقات تُنسى في جداول', d: 'إكسل لا يذكرك، ولا يخبرك أي صفقة ساخنة تحتاج اتصال الآن', icon: FileSpreadsheet },
                { t: 'تقارير متأخرة وغير دقيقة', d: 'المدير لا يعرف الأرقام إلا نهاية الشهر، بعد فوات الأوان', icon: Clock },
              ].map(item => (
                <div key={item.t} className="flex gap-4 p-4 rounded-2xl bg-red-50/50 border border-red-100">
                  <div className="w-10 h-10 rounded-xl bg-white border border-red-100 flex items-center justify-center shrink-0"><item.icon size={18} className="text-red-500" /></div>
                  <div><div className="font-semibold text-[14px]">{item.t}</div><div className="text-[13px] text-slate-600 mt-1 leading-6">{item.d}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="inline-flex px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-semibold text-emerald-700">كيف يحلها تدبير</div>
            <h2 className="mt-4 text-[28px] md:text-[36px] font-bold leading-[1.2] text-[#0F1E3D]">كل شيء منظم، واضح، ويعمل تلقائياً</h2>
            <div className="mt-8 space-y-5">
              {[
                { t: 'سجل عميل واحد لكل محادثة', d: 'اربط واتساب، وكل رسالة تُحفظ تلقائياً في ملف العميل', icon: Users },
                { t: 'لوحة Kanban ترى كل صفقة', d: 'اسحب الصفقات، وتدبير يذكرك بالمتابعة ويحسب التوقعات', icon: LayoutGrid },
                { t: 'تقارير لحظية بدون طلب', d: 'المدير يفتح لوحة المؤشرات ويرى الأداء الآن، وليس بعد شهر', icon: BarChart3 },
              ].map(item => (
                <div key={item.t} className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-[0_8px_24px_-12px_rgba(15,30,61,0.15)]">
                  <div className="w-10 h-10 rounded-xl bg-[#0F1E3D] flex items-center justify-center shrink-0"><item.icon size={18} className="text-[#F5D76E]" /></div>
                  <div><div className="font-semibold text-[14px]">{item.t}</div><div className="text-[13px] text-slate-600 mt-1 leading-6">{item.d}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-[640px] mx-auto text-center">
            <div className="inline-flex px-3 py-1 rounded-full bg-[#0F1E3D] text-[#F5D76E] text-[11px] font-semibold">المميزات الأساسية</div>
            <h2 className="mt-4 text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#0F1E3D]">مصمم لفرق المبيعات العربية، وليس مترجماً</h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">كل ميزة بُنيت بعد مقابلات مع 80 مدير مبيعات في الخليج. لا تعقيد، فقط ما تحتاجه لإغلاق صفقات أكثر.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6 md:gap-7">
            {features.map(f => (
              <div key={f.title} className={`group relative rounded-[20px] border p-6 md:p-7 bg-white hover:shadow-[0_20px_40px_-16px_rgba(15,30,61,0.18)] transition-all hover:-translate-y-1 ${f.highlight ? 'border-[#D4AF37]/50 shadow-[0_0_0_1px_rgba(212,175,55,0.15)_inset,0_16px_40px_-16px_rgba(212,175,55,0.3)]' : 'border-slate-200'}`}>
                {f.highlight && <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-[#D4AF37] text-[#0F1E3D] text-[10px] font-bold">الأكثر حباً</div>}
                <div className={`w-11 h-11 rounded-xl ${f.highlight ? 'bg-[#0F1E3D]' : f.accent} border ${f.highlight ? 'border-[#D4AF37]/20' : 'border-slate-200'} flex items-center justify-center`}>
                  <f.icon size={20} className={f.highlight ? 'text-[#F5D76E]' : 'text-[#0F1E3D]'} />
                </div>
                <h3 className="mt-5 font-bold text-[16px] text-[#0F1E3D]">{f.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-600">{f.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-[12px] font-medium text-slate-500">
                  <div className="flex-1 h-px bg-slate-100" />
                  <span className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> جاهز الآن</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE KANBAN */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F1E3D] text-white text-[11px] font-semibold"><GripVertical size={12} /> تجربة تفاعلية</div>
            <h2 className="mt-4 text-[26px] md:text-[32px] font-bold text-[#0F1E3D]">جرب لوحة الصفقات بنفسك - اسحب البطاقات</h2>
            <p className="mt-2 text-[14px] text-slate-600">اسحب البطاقات بين المراحل أو اضغط لنقلها للمرحلة التالية. شاهد الإجمالي يتحدث لحظياً.</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0F1E3D] text-white shadow-lg">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center"><TrendingUp size={16} className="text-[#F5D76E]" /></div>
            <div>
              <div className="text-[11px] text-white/60">إجمالي الصفقات</div>
              <div className="text-[18px] font-bold">{formatSAR(totalPipeline)}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-5">
          {columns.map(col => (
            <div
              key={col.id}
              onDragOver={e => e.preventDefault()}
              onDrop={() => handleDrop(col.id)}
              className="rounded-[20px] bg-[#F8FAFC] border border-slate-200 p-3 min-h-[380px] flex flex-col"
            >
              <div className="flex items-center justify-between px-1 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${col.id === 'new' ? 'bg-blue-500' : col.id === 'contact' ? 'bg-amber-500' : col.id === 'negotiation' ? 'bg-violet-500' : 'bg-emerald-500'}`} />
                  <span className="font-bold text-[13px]">{col.title}</span>
                </div>
                <span className="text-[11px] bg-white border border-slate-200 px-2 py-0.5 rounded-full">{col.deals.length}</span>
              </div>
              <div className="space-y-3 flex-1">
                {col.deals.map(deal => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={() => handleDragStart(deal.id)}
                    className={`group rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing ${draggedId === deal.id ? 'opacity-50 scale-[0.98]' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[13px] font-semibold leading-5 line-clamp-2">{deal.company}</div>
                      <button onClick={() => moveToNext(deal.id)} className="w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <ArrowLeft size={12} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[#0F1E3D]">{formatSAR(deal.value)}</span>
                      <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="w-6 h-6 rounded-full bg-[#0F1E3D] text-white flex items-center justify-center text-[11px] font-bold">{(deal as any).owner}</span>
                        {deal.days} يوم
                      </span>
                    </div>
                    <div className="mt-3 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: col.id === 'new' ? '25%' : col.id === 'contact' ? '50%' : col.id === 'negotiation' ? '75%' : '100%', background: (deal as any).color }} />
                    </div>
                  </div>
                ))}
                {col.deals.length === 0 && <div className="flex-1 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-[12px] text-slate-400 p-6 text-center">اسحب صفقة إلى هنا</div>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center text-[12px] text-slate-500">💡 نصيحة: اسحب البطاقة أو اضغط السهم لنقلها للمرحلة التالية</div>
      </section>

      {/* AI WHATSAPP GENERATOR */}
      <section className="bg-[#0F1E3D] relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1E3A8A]/40 blur-[100px] rounded-full" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#F5D76E] text-[12px] font-medium"><Sparkles size={14} /> مساعد تدبير AI</div>
            <h2 className="mt-5 text-[28px] md:text-[36px] font-bold leading-[1.15] text-white">يكتب لك رسالة الواتساب المناسبة في ثانية</h2>
            <p className="mt-4 text-[14px] leading-7 text-white/60">لا مزيد من التفكير الطويل. اختر حالة العميل ونبرة الرسالة، وسيولد مساعدنا رسالة احترافية جاهزة للإرسال.</p>

            <div className="mt-8 space-y-4">
              <div>
                <label className="text-[12px] font-medium text-white/80">حالة العميل</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {['عميل جديد', 'عميل متردد', 'متابعة بعد عرض سعر', 'عميل غاضب'].map(s => (
                    <button key={s} onClick={() => setClientStatus(s)} className={`px-3 py-2.5 rounded-xl border text-[13px] font-medium text-right transition ${clientStatus === s ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0F1E3D]' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-white/80">اسم العميل</label>
                  <input value={clientName} onChange={e => setClientName(e.target.value)} className="mt-2 w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-[14px] placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]/50" placeholder="مثال: أحمد" />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-white/80">نبرة الرسالة</label>
                  <div className="mt-2 flex gap-2">
                    {['ودود', 'احترافي', 'مقنع'].map(t => (
                      <button key={t} onClick={() => setTone(t)} className={`flex-1 py-2.5 rounded-xl border text-[12px] font-medium transition ${tone === t ? 'bg-white text-[#0F1E3D] border-white' : 'bg-white/5 border-white/10 text-white/70'}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={generateMessage} className="w-full mt-2 py-3 rounded-xl bg-[#D4AF37] text-[#0F1E3D] font-bold text-[14px] hover:bg-[#F5D76E] transition flex items-center justify-center gap-2">
                <Zap size={16} /> ولّد رسالة جديدة
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[24px] bg-white shadow-[0_32px_80px_-16px_rgba(0,0,0,0.5)] border border-white/20 overflow-hidden max-w-full">
              <div className="h-[52px] bg-[#075E54] flex items-center gap-3 px-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-[13px]">{clientName ? clientName[0] : 'ع'}</div>
                <div className="text-white"><div className="text-[13px] font-semibold">{clientName || 'العميل'}</div><div className="text-[11px] text-white/70">متصل الآن</div></div>
                <div className="mr-auto flex gap-3 text-white/70"><Phone size={18} /><Mail size={18} /></div>
              </div>
              <div className="bg-[#E5DDD5] p-4 min-h-[340px] relative" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='%23E5DDD5'/%3E%3C/svg%3E")` }}>
                <div className="max-w-[85%] ml-auto">
                  <div className="rounded-[12px] rounded-br-[4px] bg-white shadow-sm p-3.5 relative">
                    {isTyping ? (
                      <div className="flex gap-1 py-1"><span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" /><span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.1s]" /><span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" /></div>
                    ) : (
                      <>
                        <div className="text-[13px] leading-[1.8] whitespace-pre-wrap text-slate-800">{generatedMsg}</div>
                        <div className="mt-2 text-[10px] text-slate-400 text-left">{new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })} ✓✓</div>
                      </>
                    )}
                  </div>
                </div>
                <div className="absolute bottom-3 inset-x-3 flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-sm border border-slate-200">
                  <div className="flex-1 text-[12px] text-slate-400">اكتب رسالة...</div>
                  <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center"><span className="text-white text-[14px]">➤</span></div>
                </div>
              </div>
              <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">تم إنشاؤها بواسطة مساعد تدبير AI</span>
                <button onClick={() => { navigator.clipboard.writeText(generatedMsg); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F1E3D] text-white text-[12px] font-medium hover:bg-[#1E3A8A] transition">
                  {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'تم النسخ' : 'نسخ الرسالة'}
                </button>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl bg-[#D4AF37] text-[#0F1E3D] text-[11px] font-bold shadow-lg hidden md:flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" /> يوفر 7 دقائق لكل رسالة</div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {[
            { label: 'إيرادات متوقعة', value: '245,000 ر.س', change: '+18% عن الشهر الماضي', bars: [40, 65, 50, 85, 70, 90] },
            { label: 'صفقات رابحة هذا الشهر', value: '12 صفقة', change: '+3 عن السابق', bars: [30, 45, 35, 60, 55, 80] },
            { label: 'مهام متأخرة', value: '3 مهام', change: '-5 تحسّن كبير', bars: [80, 70, 60, 40, 30, 20], alert: true },
            { label: 'متوسط دورة البيع', value: '18 يوم', change: '-4 أيام أسرع', bars: [70, 60, 55, 45, 35, 30] },
          ].map(card => (
            <div key={card.label} className="rounded-[20px] border border-slate-200 bg-white p-5 hover:shadow-[0_12px_32px_-12px_rgba(15,30,61,0.15)] transition">
              <div className="flex items-start justify-between">
                <div className="text-[12px] text-slate-500">{card.label}</div>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.alert ? 'bg-red-50' : 'bg-[#0F1E3D]/5'}`}>
                  <BarChart3 size={14} className={card.alert ? 'text-red-500' : 'text-[#0F1E3D]'} />
                </div>
              </div>
              <div className="mt-3 text-[22px] font-bold text-[#0F1E3D]">{card.value}</div>
              <div className={`mt-1 text-[11px] ${card.alert ? 'text-emerald-600' : 'text-emerald-600'}`}>{card.change}</div>
              <div className="mt-4 flex items-end gap-1 h-[28px]">
                {card.bars.map((h, i) => (
                  <div key={i} className={`flex-1 rounded-full ${card.alert && i === 5 ? 'bg-red-300' : i === 5 ? 'bg-[#D4AF37]' : 'bg-slate-200'}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <div className="text-center max-w-[640px] mx-auto">
            <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#0F1E3D]">أسعار واضحة تنمو معك</h2>
            <p className="mt-3 text-[14px] text-slate-600">ابدأ مجاناً، وترقَّ عندما تحتاج. لا عقود، لا رسوم خفية.</p>
            <div className="mt-7 inline-flex p-1 rounded-full bg-white border border-slate-200 shadow-sm">
              <button onClick={() => setBilling('monthly')} className={`px-5 py-2 rounded-full text-[13px] font-medium transition ${billing === 'monthly' ? 'bg-[#0F1E3D] text-white shadow' : 'text-slate-600'}`}>شهري</button>
              <button onClick={() => setBilling('yearly')} className={`px-5 py-2 rounded-full text-[13px] font-medium transition flex items-center gap-2 ${billing === 'yearly' ? 'bg-[#0F1E3D] text-white shadow' : 'text-slate-600'}`}>سنوي <span className="px-1.5 py-0.5 rounded-full bg-[#D4AF37] text-[#0F1E3D] text-[10px] font-bold">خصم 20%</span></button>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-[1040px] mx-auto items-start">
            {/* Free */}
            <div className="rounded-[24px] border border-slate-200 bg-white p-7">
              <h3 className="font-bold text-[18px]">مجاني</h3>
              <div className="mt-3 flex items-baseline gap-1"><span className="text-[32px] font-bold">0</span><span className="text-[14px] text-slate-500">ر.س / شهر</span></div>
              <p className="mt-3 text-[13px] text-slate-600">للفرق الصغيرة التي تبدأ</p>
              <ul className="mt-6 space-y-3 text-[13px]">
                {['مستخدمان', '100 عميل', 'لوحة Kanban أساسية', 'تقارير شهرية', 'دعم مجتمع'].map(f => (
                  <li key={f} className="flex items-center gap-2"><Check size={16} className="text-emerald-500 shrink-0" /> {f}</li>
                ))}
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl border border-slate-200 font-semibold text-[14px] hover:bg-slate-50 transition">ابدأ مجاناً</button>
            </div>

            {/* Growth */}
            <div className="relative rounded-[24px] border-2 border-[#D4AF37] bg-white p-7 shadow-[0_24px_48px_-16px_rgba(212,175,55,0.35)] md:scale-[1.03]">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D4AF37] text-[#0F1E3D] text-[11px] font-bold">الأكثر طلباً</div>
              <h3 className="font-bold text-[18px] flex items-center gap-2">النمو <Sparkles size={16} className="text-[#D4AF37]" /></h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-[32px] font-bold">{billing === 'monthly' ? '199' : '159'}</span><span className="text-[14px] text-slate-500">ر.س / شهر</span>
              </div>
              {billing === 'yearly' && <div className="text-[12px] text-emerald-600 font-medium">توفّر 480 ر.س سنوياً</div>}
              <p className="mt-3 text-[13px] text-slate-600">للفرق التي تريد النمو بسرعة</p>
              <ul className="mt-6 space-y-3 text-[13px]">
                {['10 مستخدمين', 'عملاء غير محدود', 'مساعد تدبير AI كامل', 'Kanban + أتمتة', 'تكامل واتساب', 'تقارير فورية', 'دعم واتساب سريع'].map(f => (
                  <li key={f} className="flex items-center gap-2"><Check size={16} className="text-[#D4AF37] shrink-0" /> {f}</li>
                ))}
              </ul>
              <button onClick={() => scrollTo('final')} className="mt-8 w-full py-3 rounded-xl bg-[#D4AF37] text-[#0F1E3D] font-bold text-[14px] shadow-[0_8px_20px_rgba(212,175,55,0.4)] hover:bg-[#F5D76E] transition">جرب 14 يوم مجاناً</button>
              <div className="mt-3 text-center text-[11px] text-slate-500">بدون بطاقة • إلغاء في أي وقت</div>
            </div>

            {/* Pro */}
            <div className="rounded-[24px] border border-slate-200 bg-[#0F1E3D] p-7 text-white">
              <h3 className="font-bold text-[18px]">احترافي</h3>
              <div className="mt-3 flex items-baseline gap-1"><span className="text-[32px] font-bold">{billing === 'monthly' ? '399' : '319'}</span><span className="text-[14px] text-white/60">ر.س / شهر</span></div>
              <p className="mt-3 text-[13px] text-white/60">للمؤسسات والشركات الكبيرة</p>
              <ul className="mt-6 space-y-3 text-[13px] text-white/80">
                {['مستخدمين غير محدود', 'API كامل', 'مدير حساب مخصص', 'SSO وحماية متقدمة', 'تدريب فريق', 'SLA 99.9%', 'تخصيص كامل'].map(f => (
                  <li key={f} className="flex items-center gap-2"><Check size={16} className="text-[#F5D76E] shrink-0" /> {f}</li>
                ))}
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl bg-white text-[#0F1E3D] font-bold text-[14px] hover:bg-slate-100 transition">تواصل مع المبيعات</button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="text-center">
          <h2 className="text-[28px] md:text-[36px] font-bold text-[#0F1E3D]">ماذا يقول عملاؤنا؟</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {testimonials.map(t => (
            <div key={t.name} className="rounded-[20px] border border-slate-200 bg-white p-6">
              <div className="flex gap-1">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />)}</div>
              <p className="mt-4 text-[14px] leading-7 text-slate-700">“{t.text}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0F1E3D] text-white flex items-center justify-center font-bold text-[14px]">{t.name[0]}</div>
                <div><div className="text-[13px] font-semibold">{t.name}</div><div className="text-[11px] text-slate-500">{t.role} • {t.company}</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white border-y border-slate-200">
        <div className="max-w-[880px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <h2 className="text-center text-[28px] md:text-[36px] font-bold text-[#0F1E3D]">أسئلة شائعة</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className={`rounded-2xl border transition ${openFaq === i ? 'border-[#0F1E3D]/20 bg-[#F8FAFC]' : 'border-slate-200 bg-white'}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-right">
                  <span className="font-semibold text-[14px]">{f.q}</span>
                  <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${openFaq === i ? 'bg-[#0F1E3D] border-[#0F1E3D] text-white' : 'border-slate-200'}`}><ChevronDown size={16} className={`transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></span>
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-[13px] leading-7 text-slate-600">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="final" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5D76E] via-[#D4AF37] to-[#C19A2E]" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `radial-gradient(circle_at_1px_1px,_#0F1E3D_1px,_transparent_0)`, backgroundSize: '24px 24px' }} />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 text-center">
          <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.1] text-[#0F1E3D]">جاهز لتنظيم مبيعاتك؟</h2>
          <p className="mt-4 text-[15px] md:text-[18px] text-[#0F1E3D]/70 max-w-[560px] mx-auto">أنشئ حسابك في 45 ثانية. بدون بطاقة ائتمان. بدون تعقيد.</p>

          <form onSubmit={handleEmailSubmit} className="mt-8 max-w-[520px] mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-[16px] bg-white shadow-[0_16px_40px_-12px_rgba(15,30,61,0.3)] border border-black/5">
              <div className="flex-1 flex items-center gap-2 px-4">
                <Mail size={18} className="text-slate-400 shrink-0" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="بريدك الإلكتروني للعمل" className="w-full py-2.5 bg-transparent text-[14px] placeholder:text-slate-400 focus:outline-none text-right" />
              </div>
              <button type="submit" className="px-7 py-3 rounded-[12px] bg-[#0F1E3D] text-white font-bold text-[14px] hover:bg-black transition whitespace-nowrap">ابدأ الآن</button>
            </div>
            {emailError && <div className="mt-3 text-[12px] text-red-700 font-medium">{emailError}</div>}
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button type="button" className="px-5 py-2.5 rounded-full bg-white border border-[#0F1E3D]/10 text-[13px] font-medium flex items-center gap-2 hover:bg-slate-50 transition">
                <span className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center text-white text-[10px]">W</span>
                تحدث معنا واتساب
              </button>
              <span className="text-[12px] text-[#0F1E3D]/60">✓ إعداد في 45 ثانية • ✓ بدون بطاقة • ✓ إلغاء في أي وقت</span>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B152E] text-white/70">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-16 grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#0F1E3D] font-bold">ت</div>
              <span className="font-bold text-white text-[18px]">تدبير</span>
            </div>
            <p className="mt-4 text-[13px] leading-6 max-w-[320px]">نظام CRM عربي صُمم للشركات الصغيرة والمتوسطة في الخليج. بسيط، سريع، ويعمل.</p>
            <div className="mt-6 flex gap-2">
              {[Globe, Smartphone, Shield].map((Icon, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><Icon size={14} /></div>
              ))}
            </div>
          </div>
          <div><div className="text-white font-semibold text-[13px]">المنتج</div><div className="mt-4 space-y-2.5 text-[13px]"><div>المميزات</div><div>التسعير</div><div>التكاملات</div><div>الأمان</div><div>خارطة الطريق</div></div></div>
          <div><div className="text-white font-semibold text-[13px]">الشركة</div><div className="mt-4 space-y-2.5 text-[13px]"><div>عن تدبير</div><div>الوظائف</div><div>المدونة</div><div>قصص العملاء</div><div>تواصل معنا</div></div></div>
          <div><div className="text-white font-semibold text-[13px]">الدعم</div><div className="mt-4 space-y-2.5 text-[13px]"><div>مركز المساعدة</div><div>فيديوهات تعليمية</div><div>حالة النظام</div><div>API Docs</div><div>سياسة الخصوصية</div></div></div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px]">
            <div>© 2026 تدبير - صنع بفخر للشركات العربية • الرياض • دبي • صنعاء</div>
            <div className="flex items-center gap-4"><span>العربية</span><span className="w-px h-3 bg-white/20" /><span>English (soon)</span></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
