import type { Product, Order } from './types';

const rawProducts = [
  // سیت‌ها
  { name: 'سیت دود پیکان', price: 665000, outerDiameter: '۳۳-۳۴-۳۵-۳۶-۳۷/۲۵', innerDiameter: '۲۶', height: '۹' },
  { name: 'سیت هوا پیکان', price: 665000, outerDiameter: '۴۰/۲۵-۴۱/۲۵', innerDiameter: '۳۱', height: '۹' },
  { name: 'سیت دود پیکان R', price: 665000, outerDiameter: '۳۳/۲۰', innerDiameter: '۲۶', height: '۷' },
  { name: 'سیت سمند EF7', price: 665000, outerDiameter: '۳۲/۲۵-۲۸/۲۵', innerDiameter: '۲۷-۲۱', height: '۷-۷/۵۰' },
  { name: 'سیت دود نیسان', price: 665000, outerDiameter: '۳۶-۳۷-۳۸-۳۹/۲۵', innerDiameter: '۲۸', height: '۹' },
  { name: 'سیت تیبا', price: 665000, outerDiameter: '۳۸/۲۵', innerDiameter: '۲۲', height: '۶/۵۰' },
  { name: 'سیت مزدا 1600', price: 665000, outerDiameter: '۳۷/۲۵-۳۸/۲۵', innerDiameter: '۲۷', height: '۹' },
  { name: 'سیت مزدا 2000', price: 665000, outerDiameter: '۳۵/۷۵', innerDiameter: '۲۷/۸', height: '۷/۳۰' },
  { name: 'سیت دود L90', price: 725000, outerDiameter: '۲۸/۹۵', innerDiameter: '۲۳/۵', height: '۷' },
  { name: 'سیت هوا L90', price: 725000, outerDiameter: '۳۳/۷', innerDiameter: '۲۹/۳', height: '۶' },
  { name: 'سیت کامیون الوند', price: 725000, outerDiameter: '۳۵/۲۵-۳۶/۲۵', innerDiameter: '۲۷/۸', height: '۷/۰۰' },
  { name: 'سیت هوا و دود ریو', price: 725000, outerDiameter: '۲۸/۲۰-۲۷/۲۰-۳۰-۲۹', innerDiameter: '۲۴-۲۲', height: '۷' },
  { name: 'سیت دود پراید', price: 732000, outerDiameter: '۳۱/۲۵-۳۲/۲۵', innerDiameter: '۲۳/۵۰', height: '۹' },
  { name: 'سیت هوا پراید', price: 732000, outerDiameter: '۳۴/۲۵-۳۵/۲۵', innerDiameter: '۲۶', height: '۷/۰۰' },
  { name: 'سیت دود پاترول', price: 7980000, outerDiameter: '۳۹-۴۰-۴۱/۲۵', innerDiameter: '۳۱', height: '۹' },
  { name: 'سیت هوا سایپا', price: 7980000, outerDiameter: '۴۵-۴۶/۲۵', innerDiameter: '۲۷', height: '۸/۹۰' },
  { name: 'سیت دود سایپا', price: 7980000, outerDiameter: '۳۹-۴۰-۴۱/۲۵', innerDiameter: '۲۲', height: '۹' },
  { name: 'سیت دود سایپا R', price: 7980000, outerDiameter: '۳۹-۴۰-۴۱/۲۵', innerDiameter: '۲۴', height: '۸' },
  { name: 'سیت دود پژو 405', price: 8798000, outerDiameter: '۳۶-۳۷/۲۰', innerDiameter: '۳۰/۵۰', height: '۸' },
  { name: 'سیت هوا پژو 405', price: 8798000, outerDiameter: '۴۲-۴۳/۲۰', innerDiameter: '۳۷/۲۰', height: '۸/۵۰' },
  { name: 'سیت دود نیسان دیزل', price: 8798000, outerDiameter: '۳۶/۹۵-۳۷/۲۵', innerDiameter: '۳۱-۳۰', height: '۷/۵۰-۸' },
  { name: 'سیت هوا نیسان دیزل', price: 8798000, outerDiameter: '۴۱/۵۰', innerDiameter: '۲۶', height: '۷/۵۰' },
  { name: 'سیت دود آمیکو 1942', price: 8896000, outerDiameter: '۳۶/۹۵-۳۷/۱۰', innerDiameter: '۳۱/۸', height: '۷/۳۰' },
  { name: 'سیت هوا آمیکو 1943', price: 8896000 },
  { name: 'سیت دود ایویکو A270', price: 8896000 },
  { name: 'سیت هوا ایویکو A270', price: 8896000 },
  { name: 'سیت دود ایویکو 330', price: 8896000 },
  { name: 'سیت هوا ایویکو 331', price: 8896000 },
  { name: 'سیت کامیون BMC', price: 8896000 },
  { name: 'سیت کامیون جاندیر', price: 8896000 },
  { name: 'سیت دود خاور بادسان', price: 8896000 },
  { name: 'سیت هوا خاور بادسان', price: 8896000 },
  { name: 'سیت دود یورو 3 ده‌تن', price: 8896000 },
  { name: 'سیت هوا یورو 3 ده‌تن', price: 8896000 },
  { name: 'سیت دانگ‌فنگ', price: 8896000 },
  { name: 'سیت دود بنز سواری', price: 10986000 },
  { name: 'سیت هوا بنز خاور', price: 10986000 },
  { name: 'سیت دود بنز خاور', price: 10986000 },
  { name: 'سیت دود بنز 457', price: 10986000 },
  { name: 'سیت هوا بنز 457', price: 10986000 },
  { name: 'سیت دود بنز ده‌تن', price: 10986000 },
  { name: 'سیت هوا بنز ده‌تن', price: 10986000 },
  { name: 'سیت دود بنز مایلر', price: 10986000 },
  { name: 'سیت هوا بنز مایلر', price: 10986000 },
  { name: 'سیت دود یورو 2 ده‌تن', price: 10986000 },
  { name: 'سیت هوا یورو 2 ده‌تن', price: 10986000 },
  { name: 'سیت عمومی مخصوص', price: 9986000 },
  { name: 'سیت رومان', price: 1070000 },
  { name: 'سیت دود هیوندا', price: 1070000 },
  { name: 'سیت هوا هیوندا', price: 1070000 },
  { name: 'سیت دود ایسوزو 6تن', price: 1070000 },
  { name: 'سیت هوا ایسوزو 6تن', price: 1070000 },
  { name: 'سیت دود بنز سیلندر 8', price: 1070000 },
  { name: 'سیت هوا بنز سیلندر 8', price: 1070000 },
  { name: 'سیت دود اتوبوس', price: 1070000 },
  { name: 'سیت هوا اتوبوس', price: 1070000 },
  { name: 'سیت دود اسکانیا', price: 1070000 },
  { name: 'سیت هوا اسکانیا', price: 1070000 },
  { name: 'سیت دود ولوو N10', price: 2070000 },
  { name: 'سیت هوا ولوو N10', price: 2070000 },
  { name: 'سیت دود FH', price: 2070000 },
  { name: 'سیت هوا FH', price: 2070000 },
  { name: 'سیت دود ولوو F12', price: 2070000 },
  { name: 'سیت هوا ولوو F12', price: 2070000 },
  { name: 'سیت دود هوو', price: 2070000 },
  { name: 'سیت هوا هوو', price: 2070000 },
  { name: 'سیت سنگی', price: 2070000 },
  { name: 'سیت دود رنو شهاب', price: 1070000 },
  { name: 'سیت هوا رنو شهاب', price: 1070000 },
  // گیت‌ها
  { name: 'گیت پژو 405', price: 300000 },
  { name: 'گیت پژو 206 تیپ 2', price: 300000 },
  { name: 'گیت پژو 206', price: 511000 },
  { name: 'گیت L90 EF7', price: null },
  { name: 'گیت زانتیا', price: null },
  { name: 'گیت پراید', price: 300000 },
  { name: 'گیت تیبا', price: 270000 },
  { name: 'گیت پیکان اونجر', price: 270000 },
  { name: 'گیت روآ', price: 270000 },
  { name: 'گیت روا سال', price: 270000 },
  { name: 'گیت سایپا', price: 345000 },
  { name: 'گیت نیسان دیزل', price: 307500 },
  { name: 'گیت خاور', price: 377500 },
  { name: 'گیت رنو شهاب', price: 378333 },
  { name: 'گیت ده تن', price: 377917 },
  { name: 'گیت پیکان دولوکس', price: 275000 },
  { name: 'گیت دوو ریسر', price: 275000 },
  { name: 'گیت دود ماتن', price: 333000 },
  { name: 'گیت مزدا 1600 قدیم', price: 300000 },
  { name: 'گیت مزدا 1600 جدید', price: 300000 },
  { name: 'گیت پراید کاسه‌نمد', price: null },
  { name: 'گیت نیسان سایپا برنجی', price: null },
  { name: 'گیت نیسان پاترول', price: null },
  { name: 'گیت نیسان زامیاد', price: null },
  { name: 'گیت ون نارون برنجی', price: null },
  { name: 'گیت ون نارون چدن', price: null },
  { name: 'گیت ریو فسفری', price: null },
  { name: 'گیت MVM X33', price: 270000 },
  { name: 'گیت MVM110', price: 270000 },
  { name: 'گیت IVECO A60', price: 345000 },
  { name: 'گیت ریو', price: null },
  { name: 'گیت ون دلیکا چدن', price: null },
  { name: 'گیت ون دلیکا برنجی', price: null },
  { name: 'گیت MVM برنجی', price: null },
  // قطعات متفرقه
  { name: 'لاستیک سوپاپ پژو', price: null, type: 'لاستیک سوپاپ', carModel: 'پژو' },
  { name: 'شیم پژو', price: 80000, type: 'شیم', carModel: 'پژو' },
  { name: 'سرسیلندر لخت XU7', price: null, type: 'سرسیلندر', carModel: 'XU7' },
  { name: 'سرسیلندر کامل XU7', price: null, type: 'سرسیلندر', carModel: 'XU7' },
  { name: 'سرسیلندر لخت نیسان', price: null, type: 'سرسیلندر', carModel: 'نیسان' },
  { name: 'سرسیلندر کامل نیسان', price: null, type: 'سرسیلندر', carModel: 'نیسان' },
  { name: 'سرسیلندر لخت پراید', price: null, type: 'سرسیلندر', carModel: 'پراید' },
  { name: 'سرسیلندر کامل پراید', price: null, type: 'سرسیلندر', carModel: 'پراید' },
  { name: 'سرسیلندر لخت ده‌تن', price: null, type: 'سرسیلندر', carModel: 'ده‌تن' },
  { name: 'سرسیلندر کامل ده‌تن', price: null, type: 'سرسیلندر', carModel: 'ده‌تن' },
  { name: 'سرسیلندر لخت روآ', price: null, type: 'سرسیلندر', carModel: 'روآ' },
  { name: 'سرسیلندر کامل روآ', price: null, type: 'سرسیلندر', carModel: 'روآ' },
];

let productCounter = 0;
const generateProductCode = () => `AUTO-${String(++productCounter).padStart(5, '0')}`;

const carModels = ['پیکان', 'سمند', 'نیسان', 'تیبا', 'مزدا', 'L90', 'الوند', 'ریو', 'پراید', 'پاترول', 'سایپا', 'پژو', 'آمیکو', 'ایویکو', 'BMC', 'جاندیر', 'خاور', 'دانگ‌فنگ', 'بنز', 'رومان', 'هیوندا', 'ایسوزو', 'اتوبوس', 'اسکانیا', 'ولوو', 'هوو', 'رنو', 'زانتیا', 'روآ', 'دوو', 'MVM', 'ون'];

const getTypeAndModel = (name: string, p: any) => {
    if (p.type) return { type: p.type, carModel: p.carModel, category: null };
    
    let type: Product['type'] = 'متفرقه';
    if (name.includes('سیت')) type = 'سیت';
    else if (name.includes('گیت')) type = 'گیت';
    else if (name.includes('سرسیلندر')) type = 'سرسیلندر';
    else if (name.includes('شیم')) type = 'شیم';
    else if (name.includes('لاستیک سوپاپ')) type = 'لاستیک سوپاپ';
    
    let category: string | null = null;
    if (name.includes('دود')) category = 'دود';
    else if (name.includes('هوا')) category = 'هوا';

    let carModel = 'عمومی';
    for (const model of carModels) {
        if (name.includes(model)) {
            carModel = model;
            break;
        }
    }
    
    return { type, carModel, category };
};

const getImage = (type: Product['type']) => {
    switch (type) {
        case 'سیت': return { url: 'https://picsum.photos/seed/seat/400/300', hint: 'engine part' };
        case 'گیت': return { url: 'https://picsum.photos/seed/gate/400/300', hint: 'metal tube' };
        case 'سرسیلندر': return { url: 'https://picsum.photos/seed/cylinder/400/300', hint: 'car engine' };
        case 'شیم': return { url: 'https://picsum.photos/seed/shim/400/300', hint: 'metal washer' };
        case 'لاستیک سوپاپ': return { url: 'https://picsum.photos/seed/seal/400/300', hint: 'rubber seal' };
        default: return { url: 'https://picsum.photos/seed/misc/400/300', hint: 'metal parts' };
    }
}

export const generateProducts = (): Product[] => {
    productCounter = 0; // Reset counter for consistent codes
    return rawProducts.map((p, index) => {
        const { type, carModel, category } = getTypeAndModel(p.name, p);
        const { url, hint } = getImage(type);
        return {
            id: `${index + 1}`,
            name: p.name,
            productCode: generateProductCode(),
            price: p.price,
            stock: Math.floor(Math.random() * 200) + 10,
            type: type,
            carModel: carModel,
            category: category,
            imageUrl: url,
            imageHint: hint,
            outerDiameter: p.outerDiameter,
            innerDiameter: p.innerDiameter,
            height: p.height,
        };
    });
}

// Initial empty array for server render
export const products: Product[] = [];


export const orders: Order[] = [
    { id: 'ORD-001', customerName: 'شرکت بهمن موتور', date: '2024-05-01', total: 12500000, status: 'تحویل داده شده', items: [{ productId: '19', quantity: 1, price: 8798000 }, { productId: '73', quantity: 5, price: 300000 }] },
    { id: 'ORD-002', customerName: 'ایران خودرو', date: '2024-05-03', total: 1842000, status: 'تحویل داده شده', items: [{ productId: '1', quantity: 1, price: 665000 }, { productId: '2', quantity: 1, price: 665000 }, { productId: '72', quantity: 2, price: 511000 }] },
    { id: 'ORD-003', customerName: 'فروشگاه یدکی مرکزی', date: '2024-05-04', total: 665000, status: 'ارسال شده', items: [{ productId: '4', quantity: 1, price: 665000 }] },
    { id: 'ORD-004', customerName: 'سایپا یدک', date: '2024-05-05', total: 911000, status: 'در حال بررسی', items: [{ productId: '13', quantity: 1, price: 732000 }, { productId: '6', quantity: 1, price: 665000 }] },
    { id: 'ORD-005', customerName: 'تعمیرگاه برادران حسینی', date: '2024-05-05', total: 10986000, status: 'لغو شده', items: [{ productId: '36', quantity: 1, price: 10986000 }] }
];
