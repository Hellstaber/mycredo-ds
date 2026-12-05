'use client';
// Live previews for each component page (generated from components/*/preview.html)
import React from 'react';
import MyCredo from './mycredo';
const window = { MyCredo };
const DEMOS = {"Button":function(){var M=window.MyCredo,h=React.createElement;
return h('div', null,
      h('div', { className: 'row' }, h(M.Button, null, 'შესვლა'), h(M.Button, { variant: 'secondary' }, 'გაუქმება'), h(M.Button, { variant: 'destructive' }, 'წაშლა'), h(M.Button, { variant: 'text' }, 'რეგისტრაცია')),
      h('div', { className: 'row' }, h(M.Button, { size: 'medium', iconStart: 'transfer' }, 'გადარიცხვა'), h(M.Button, { size: 'small', variant: 'secondary', iconEnd: 'chevron-right' }, 'ყველა'), h(M.Button, { disabled: true }, 'Disabled'), h(M.Button, { variant: 'secondary', disabled: true }, 'Disabled')));
  },
"IconButton":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row' }, h(M.IconButton, { variant: 'primary', icon: 'add', label: 'Add' }), h(M.IconButton, { icon: 'notification', label: 'Notifications' }), h(M.IconButton, { size: 'medium', icon: 'search', label: 'Search' }), h(M.IconButton, { size: 'small', icon: 'close', label: 'Close' }), h(M.IconButton, { disabled: true, icon: 'more', label: 'More' }));
  },
"FilterChip":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.FilterChip,{iconStart:'clock'},'დროპდაუნ'),h(M.FilterChip,{active:true},'ბარათები'));
  },
"NewOperationButton":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.NewOperationButton,null,'გადარიცხე ახალ მიმღებთან'));
  },
"SmallList":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.SmallList,null,'სესხის საწყისი თანხა'));
  },
"InputField":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'col card' },
      h(M.InputField, { label: 'სახელი', helper: 'Informative Text' }),
      h(M.InputField, { label: 'პაროლი', type: 'password', defaultValue: 'secret12', iconEnd: 'eye-off' }),
      h(M.InputField, { label: 'პირადი ნომერი', defaultValue: '0100', error: 'Error Text' }),
      h(M.InputField, { label: 'Disabled', disabled: true }));
  },
"OtpInput":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'col' }, h(M.OtpInput, { defaultValue: '24' }), h(M.OtpInput, { defaultValue: '1234', error: true }));
  },
"AmountInput":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row' }, h(M.AmountInput, { label: 'თანხა', helper: 'ხელმისაწვდომი: 1,250.00 ₾' }), h(M.AmountInput, { label: 'თანხა', defaultValue: '24.5', helper: 'Additional Text' }), h(M.AmountInput, { label: 'თანხა', defaultValue: '9000', error: 'არასაკმარისი თანხა' }));
  },
"Search":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Search,{placeholder:'Search'}),h(M.Search,{defaultValue:'Magti'}));
  },
"AccountSelect":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.AccountSelect,{label:'Title'}),h(M.AccountSelect,{label:'საიდან',value:{title:'MasterCard Standard',iban:'GE68CB*****0005',amount:'573.03 ₾'}}));
  },
"DueRow":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:492,background:'var(--bg-additional)',paddingTop:12}},h(M.DueRow,{title:'Telasi',description:'ელექტროენერგია',amount:'22.00'}));
  },
"Checkbox":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row' }, h(M.Checkbox, { label: 'Label', description: 'Description' }), h(M.Checkbox, { label: 'ვეთანხმები პირობებს', defaultChecked: true }), h(M.Checkbox, { label: 'Disabled', disabled: true }), h(M.Checkbox, { label: 'Checked disabled', checked: true, disabled: true }));
  },
"Radio":function(){var M=window.MyCredo,h=React.createElement;
var s = React.useState('a');
    return h('div', { className: 'row' }, ['a', 'b'].map(function (v) { return h(M.Radio, { key: v, name: 'r', value: v, checked: s[0] === v, onChange: s[1], label: v === 'a' ? 'ლარი' : 'დოლარი', description: 'Description' }); }), h(M.Radio, { label: 'Disabled', disabled: true }), h(M.Radio, { label: 'Checked disabled', checked: true, disabled: true }));
  },
"RadioBox":function(){var M=window.MyCredo,h=React.createElement;
var s = React.useState('gel');
    return h('div', { className: 'row' }, [['gel', 'ლარი'], ['usd', 'დოლარი'], ['eur', 'ევრო']].map(function (o) { return h(M.RadioBox, { key: o[0], name: 'cur', value: o[0], checked: s[0] === o[0], onChange: s[1], label: o[1], description: 'ანგარიში' }); }));
  },
"Switch":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row' }, h(M.Switch, { label: 'Face ID' }), h(M.Switch, { defaultChecked: true, label: 'შეტყობინებები' }), h(M.Switch, { disabled: true, ariaLabel: 'Disabled' }));
  },
"Tabs":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Tabs,{items:['ანგარიშები',{label:'ბარათები',dot:true}]}));
  },
"Dropdown":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.Dropdown,{checkable:true,items:[{label:'დასახელება',checked:true},{label:'დასახელება'},{label:'დასახელება'},{label:'დასახელება'}]}),h(M.Dropdown,{items:[{label:'Visa',iconStart:'card'},{label:'ანგარიში',iconStart:'bank'},{label:'სხვა',iconStart:'more'}]}));
  },
"DropdownRow":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{width:288,padding:12,background:'var(--bg-additional)'}},h(M.DropdownRow,{label:'დასახელება',iconStart:'home'}));
  },
"Accordion":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Accordion,{title:'სათაური'},'ტექსტი'),h(M.Accordion,{title:'სათაური',defaultOpen:true},'აქ უნდა იყოს დიდი ტექსტი'));
  },
"CurrencyOption":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.CurrencyOption,{label:'GEL',amount:'16,600 ₾',selected:true}),h(M.CurrencyOption,{label:'USD',amount:'0 $'}));
  },
"SelectableCard":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.SelectableCard,{title:'Title',amount:'0.00₾',rows:[['Title','Title'],['Title','Title']]}),h(M.SelectableCard,{title:'Title',amount:'120.00₾',selected:true}));
  },
"AccountOption":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.AccountOption,{title:'MasterCard Standard',starred:true,iban:'GE68CB*****0005',amount:'573.03 ₾'}),h(M.AccountOption,{title:'Visa Gold',iban:'GE12CB*****1234',amount:'12.40 ₾',selected:true}));
  },
"Badge":function(){var M=window.MyCredo,h=React.createElement;
return h('div', null,
      h('div', { className: 'row' }, h(M.Badge, { iconStart: 'hub' }, 'Label'), h(M.Badge, { filled: true }, 'ყველა'), h(M.Badge, { stroke: true }, 'ბარათები'), h(M.Badge, { disabled: true }, 'Disabled')),
      h('div', { className: 'row' }, h(M.Badge, { size: 'small' }, 'Label'), h(M.Badge, { size: 'small', filled: true }, 'Filled'), h(M.Badge, { size: 'small', stroke: true, iconStart: 'lock' }, 'დაბლოკილი')));
  },
"StatusBadge":function(){var M=window.MyCredo,h=React.createElement;
return h('div', null,
      h('div', { className: 'row' }, ['positive', 'neutral', 'informative', 'warning', 'negative'].map(function (t) { return h(M.StatusBadge, { key: t, tone: t }, 'დამტკიცებული'); })),
      h('div', { className: 'row' }, ['positive', 'warning', 'negative'].map(function (t) { return h(M.StatusBadge, { key: t, tone: t, size: 'small' }, 'დამტკიცებული'); })));
  },
"CardStatus":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.CardStatus,{status:'blocked'},'დაბლოკილი'),h(M.CardStatus,{status:'inactive'},'არააქტიური'),h(M.CardStatus,{status:'digital'},'ციფრული'));
  },
"InlineFeedback":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'col' }, ['info', 'success', 'warning', 'negative'].map(function (t) { return h(M.InlineFeedback, { key: t, tone: t }, 'Inline feedback description'); }));
  },
"SmallFeedback":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row' }, ['info', 'success', 'warning', 'error'].map(function (t) { return h(M.SmallFeedback, { key: t, tone: t }, 'Small Feedback'); }));
  },
"Alert":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:390}},['success','error','warning'].map(function(t){return h(M.Alert,{key:t,tone:t,title:'All Done',onClose:function(){}},'Information Text here');}));
  },
"Result":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row',style:{gap:40}},h(M.Result,{tone:'success',title:'სათაური'},'ქვეტექსტი'),h(M.Result,{tone:'error',title:'შეცდომა'},'ქვეტექსტი'));
  },
"Tooltip":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.Tooltip,{placement:'top'},'Tooltip top'),h(M.Tooltip,{placement:'bottom'},'Tooltip bottom'),h(M.Tooltip,{placement:'left'},'Left'),h(M.Tooltip,{placement:'none'},'Tooltip centre'));
  },
"ProgressBar":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.ProgressBar,{value:.25}),h(M.ProgressBar,{value:.75}));
  },
"CarouselDots":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.CarouselDots,{index:0}),h(M.CarouselDots,{index:1}),h(M.CarouselDots,{index:2,count:4}));
  },
"EmptyState":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:390,paddingTop:16}},h(M.EmptyState,{title:'ტრანზაქციები ცარიელია',primaryAction:{label:'გადარიცხვა'},secondaryAction:{label:'შევსება'}},'პირველი ტრანზაქციის შემდეგ აქ გამოჩნდება'));
  },
"Disclaimer":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Disclaimer,{title:'საიდან'},'აირჩიეთ ანგარიში, საიდანაც გსურთ თანხის ჩამოჭრა'));
  },
"NavigationBar":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col',style:{maxWidth:390,padding:0,gap:8}},h(M.NavigationBar,{variant:'home',name:'Username',greeting:'Welcome',actions:[{icon:'notification',label:'Notifications'},{icon:'more',label:'Menu'}]}),h(M.NavigationBar,{variant:'large',title:'ბარათები',subtitle:'Additonal Text',actions:[{icon:'search',label:'Search'},{icon:'add',label:'Add'}]}),h(M.NavigationBar,{title:'Terry Vetrovs',subtitle:'Transfer to',media:h(M.ListSlot,{type:'logo'}),actions:[{icon:'star',label:'Favourite'},{icon:'more',label:'More'}]}),h(M.NavigationBar,{variant:'page',title:'Page Title',step:2,steps:4,actions:[{icon:'close',label:'Close'}]}));
  },
"TabBar":function(){var M=window.MyCredo,h=React.createElement;
var s=React.useState(0);return h('div',{style:{maxWidth:390}},h(M.TabBar,{value:s[0],onChange:s[1],items:[{icon:'home',label:'მთავარი'},{icon:'transfer',label:'გადარიცხვები'},{icon:'card',label:'პროდუქტები'},{icon:'clock',label:'ისტორია'},{icon:'more',label:'მეტი'}]}));
  },
"ListItem":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:390,background:'var(--bg-additional)',paddingTop:12}},h(M.ListItem,{title:'Label',description:'Description',start:h(M.ListSlot,{type:'label',label:'12'}),end:h(M.Icon,{name:'chevron-right',size:20})}),h(M.ListItem,{overline:'Title',title:'Content',end:h(M.Icon,{name:'copy',size:20})}));
  },
"ListSlot":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.ListSlot,{type:'icon',icon:'transfer'}),h(M.ListSlot,{type:'logo'}),h(M.ListSlot,{type:'avatar',name:'Ana Beridze'}),h(M.ListSlot,{type:'label',label:'12'}),h(M.ListSlot,{type:'icon',icon:'card',size:48,tone:'neutral'}));
  },
"Avatar":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.Avatar,{name:'David Sarajishvili',size:64}),h(M.Avatar,{name:'Nino K',size:48}),h(M.Avatar,{size:40}),h(M.Avatar,{name:'Terry Vetrovs',size:32}));
  },
"Transaction":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:390,background:'var(--bg-additional)',paddingTop:12,display:'flex',flexDirection:'column',gap:12}},h(M.Transaction,{title:'Transaction Title',amount:'45.00',meta:'13:35 • გადახდა'}),h(M.Transaction,{type:'income',title:'Transaction Title',amount:'45.00',meta:'13:35 • ჩარიცხვა'}),h(M.Transaction,{type:'blocked',title:'Transaction Title',amount:'45.00'}));
  },
"Contact":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{style:{maxWidth:390,background:'var(--bg-additional)',paddingTop:12}},h(M.Contact,{name:'Ana Beridze',description:'+995 5XX XX XX XX',onAction:function(){}}));
  },
"KeyValue":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.KeyValue,{label:'Title',value:'Title',divider:false}),h(M.KeyValue,{label:'საკომისიო',value:'0.00 ₾'}));
  },
"Divider":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Divider,{label:'Or'}),h(M.Divider));
  },
"CheckListItem":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.CheckListItem,{title:'Long Text here',description:'Description text here'}));
  },
"Schedule":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.Schedule,{title:'TItle',date:'15.12.2026',rows:[['ძირი','300.00 ₾'],['პროცენტი','42.00 ₾'],['საკომისიო','0.00 ₾'],['ჯამი','342.00 ₾']]}));
  },
"SummaryTiles":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.SummaryTiles,{items:[{label:'გადარიცხვა',value:'94,000.00 ₾',tone:'primary'},{label:'ჩარიცხვა',value:'94,000.00 ₾',tone:'positive'}]}));
  },
"AccountCard":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.AccountCard,{name:'სახელფასო',starred:true,balance:'16,600.00 ₾',status:h(M.CardStatus,{status:'blocked'},'დაბლოკილი'),currencies:['₾ 16,600','$ 0','€ 0']}));
  },
"LoanCard":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.LoanCard,{title:'სამომხმარებლო სესხი',amount:'5,000.00 ₾',date:'08 აგვ. 2023',status:'accepted',statusLabel:'დამტკიცებული'}),h(M.LoanCard,{title:'სესხი',amount:'2,000.00 ₾',date:'08 აგვ. 2023',status:'process',statusLabel:'განხილვაში'}),h(M.LoanCard,{title:'სესხი',amount:'900.00 ₾',date:'08 აგვ. 2023',status:'rejected',statusLabel:'უარყოფილი'}));
  },
"CategoryCard":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.CategoryCard,{icon:'card',title:'სამომხმარებლო',description:'ეფექტური 12.3%-დან',rates:['₾ 9.95%','$ 9.5%','€ 8%'],note:'ეფექტური - ₾9.95%-მდე'}),h(M.CategoryCard,{vertical:true,icon:'bank',badge:'New',title:'სათაური',description:'ეფექტური 12.3%-დან ლარში'}));
  },
"Shortcut":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row',style:{background:'var(--gradient-4)'}},h(M.Shortcut,{icon:'transfer',label:'გადარიცხვა'}),h(M.Shortcut,{icon:'card',label:'ბარათები',starred:true}),h(M.Shortcut,{icon:'add',label:'Long Title'}));
  },
"FavouriteItem":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.FavouriteItem,{name:'David Sarajishvili',amount:'-55.00 ₾'}),h(M.FavouriteItem,{name:'Telasi',amount:'-22.00 ₾'}));
  },
"ContactVertical":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.ContactVertical,{name:'Nino',description:'Credo'}),h(M.ContactVertical,{name:'Giorgi',description:'TBC',starred:true}));
  },
"News":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.News,{title:'Title',badge:'New'}),h(M.News,{title:'Title',seen:true}));
  },
"Template":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.Template,{title:'Long title here',amount:'267.00₾',label:'12',unread:true}),h(M.Template,{title:'Internet',amount:'45.00₾'}));
  },
"OperationItem":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.OperationItem,{icon:'transfer',label:'Long Title goes here'}),h(M.OperationItem,{icon:'card',label:'ბარათის შეკვეთა',badge:'New'}));
  },
"Widget":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'row'},h(M.Widget,{title:'მობილბანკის კურსები'},h(M.KeyValue,{label:'USD',value:'2.69',divider:false}),h(M.KeyValue,{label:'EUR',value:'2.91'}),h(M.KeyValue,{label:'GBP',value:'3.40'})));
  },
"ImageUpload":function(){var M=window.MyCredo,h=React.createElement;
return h('div',{className:'col'},h(M.ImageUpload,null),h(M.ImageUpload,{state:'loading'}),h(M.ImageUpload,{state:'uploaded',fileName:'passport.jpg'}));
  },
"Icon":function(){var M=window.MyCredo,h=React.createElement;
return h('div', { className: 'row', style: { color: 'var(--gray-900)' } }, M.Icon.names.map(function (n) {
      return h('div', { key: n, title: n, style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 72, fontSize: 10, color: 'var(--alpha-500)' } }, h(M.Icon, { name: n, size: 24, color: 'var(--gray-900)' }), n);
    }));
  }};
export default DEMOS;
