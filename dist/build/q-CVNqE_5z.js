const d=(n,o,t)=>{let e=`*طلب جديد من المتجر (سيف سنتر)*

`;return e+=`*👤 معلومات الزبون:*
`,e+=`• الاسم: ${n.name}
`,e+=`• الهاتف: ${n.phone}
`,e+=`• العنوان: ${n.address}
`,n.landmark&&(e+=`• أقرب نقطة دالة: ${n.landmark}
`),n.notes&&(e+=`• ملاحظات إضافية: ${n.notes}

`),e+=`*🛒 المنتجات المطلوبة:*
`,o.forEach((a,s)=>{e+=`${s+1}. ${a.name}
`,e+=`   - الكمية: ${a.quantity}
`,e+=`   - السعر: ${a.price.toLocaleString()} د.ع
`}),e+=`
*💰 المجموع الكلي: ${t.toLocaleString()} د.ع*`,`https://wa.me/9647508228220?text=${encodeURIComponent(e)}`};export{d as g};
