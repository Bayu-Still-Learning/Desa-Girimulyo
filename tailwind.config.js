export default { content: ['./index.html','./src/**/*.{ts,tsx}'],
 theme:{extend:{
  fontFamily:{head:['"Plus Jakarta Sans"','sans-serif'],body:['Inter','sans-serif'],mono:['"JetBrains Mono"','monospace']},
  colors:{
   bg:'#FAFAFA', surface:'#FFFFFF', subtle:'#FAFAFA',
   s1:'#FFFFFF', s2:'#FAFAFA', s3:'#FAFAFA',
   line:'#E4E4E7', ink:'#09090B', navy:'#09090B', navy2:'#18181B',
   bone:'#09090B', mute:'#52525B', micro:'#A1A1AA',
   // PENTING: jangan memakai nama "amber" di sini — itu akan menimpa seluruh
   // skala amber bawaan Tailwind (amber-50/200/400/500/700/800) sehingga
   // kelas seperti bg-amber-500 & text-amber-800 ikut hilang.
   siger:'#D97706', gold:'#D97706', goldDeep:'#B45309',
   tint:'#FEF3C7', terracotta:'#B45309', footer:'#09090B'},
  boxShadow:{ elev:'0 1px 2px rgba(9,9,11,0.04)' }
 }}}
