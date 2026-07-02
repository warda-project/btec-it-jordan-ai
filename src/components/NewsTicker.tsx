export default function NewsTicker() {

const news=[

"📢 سيتم إضافة آخر أخبار وزارة التربية هنا",

"📢 سيتم إضافة تحديثات Pearson هنا",

"📢 سيتم إضافة أخبار BTEC الأردن هنا"

];

return(

<div className="overflow-hidden rounded-xl border border-cyan-500 bg-slate-900 py-3 mb-8">

<div className="whitespace-nowrap animate-[marquee_20s_linear_infinite]">

{news.map((item,index)=>(

<span key={index} className="mx-10 text-cyan-300 font-semibold">

{item}

</span>

))}

</div>

</div>

)

}