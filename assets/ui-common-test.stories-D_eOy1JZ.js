import{j as e,Y as n,R as a,X as Le,a as Re}from"./iframe-CpJREnKf.js";import{B as O,a as s,b as ze,c as Me,d as Xe,e as I,f as qe,C as We,D as Ee,g as Fe,h as Ge,H as Je,i as Ke,j as Qe,I as Ue,P as Ze,k as et,T as tt,l as nt,m as ot,n as rt,o as st,V as at}from"./ui-common-BDlyB8GH.js";import{T as r}from"./ZoomOut-Dqgl5CdD.js";import"./preload-helper-C1FmrZbK.js";import"./Headings-BHuqogkP.js";import"./index-CQ8VQb9g.js";const mt={title:"Components/ui-common",tags:["autodoc"]};function i(){return e.jsxs(n,{gap:"$4",children:[e.jsx(O,{children:"Default Badge"}),e.jsx(O,{color:"$red10",backgroundColor:"$red2",children:"Red Badge"})]})}function c(){return e.jsxs(n,{gap:"$4",children:[e.jsx(s,{children:"Normal Button"}),e.jsx(s,{color:"$blue10",backgroundColor:"$blue2",children:"Colored Button"})]})}function u(){return e.jsx(n,{gap:"$4",children:e.jsx(ze,{children:"Contrast Button"})})}function d(){return e.jsx(n,{gap:"$4",children:e.jsx(Me,{children:"Outlined Button"})})}function l(){return e.jsx(n,{gap:"$4",backgroundColor:"$black",padding:"$4",children:e.jsx(Xe,{children:"Inverse Button"})})}function p(){return e.jsxs(n,{gap:"$4",children:[e.jsx(I,{href:"#",children:"Link Button"}),e.jsx(I,{disabled:!0,children:"Disabled Link"})]})}function m(){let[o,t]=a.useState(!1);return e.jsx(n,{gap:"$4",children:e.jsx(qe,{checked:o,setChecked:t,color:"$yellow10",backgroundColor:"$gray5",iconOn:require("@tamagui/lucide-icons").Sun,iconOff:require("@tamagui/lucide-icons").Moon})})}function T(){let[o,t]=a.useState(!1);return e.jsxs(Le,{gap:"$4",alignItems:"center",children:[e.jsx(We,{checked:o,onCheckedChange:t}),e.jsx(r,{children:"Check me"})]})}function g(){let[o,t]=a.useState(!1);return e.jsxs(n,{children:[e.jsx(s,{onPress:function(){t(!0)},children:"Open Dialog"}),e.jsxs(Ee,{open:o,onOpenChange:t,title:"Dialog Title",description:"This is the dialog description.",children:[e.jsx(r,{children:"Dialog Content"}),e.jsx(s,{onPress:function(){t(!1)},marginTop:"$4",children:"Close"})]})]})}function h(){let[o,t]=a.useState(!1);return e.jsxs(n,{children:[e.jsx(s,{onPress:function(){t(!0)},children:"Open Confirm Dialog"}),e.jsx(Fe,{open:o,onOpenChange:t,title:"Confirm Action",description:"Are you sure you want to proceed?",onConfirm:function(){alert("Confirmed"),t(!1)},onCancel:function(){t(!1)}})]})}function _(){let[o,t]=a.useState("apple");return e.jsx(Ge,{value:o,onValueChange:t,options:[{name:"apple",title:"Apple"},{name:"banana",title:"Banana"},{name:"orange",title:"Orange"}]})}function f(){return e.jsx(Je,{href:"/"})}function x(){return e.jsxs(n,{gap:"$4",width:200,children:[e.jsx(r,{children:"Above"}),e.jsx(Ke,{}),e.jsx(r,{children:"Below"})]})}function B(){return e.jsxs(n,{gap:"$4",width:300,children:[e.jsx(r,{children:"Above"}),e.jsx(Qe,{text:"OR"}),e.jsx(r,{children:"Below"})]})}function k(){return e.jsx(Re,{width:300,height:200,children:e.jsx(Ue,{source:{uri:"https://placehold.co/600x400"},origWidth:600,origHeight:400})})}function S(){return e.jsxs(Le,{height:50,backgroundColor:"$gray5",children:[e.jsx(r,{children:"Left"}),e.jsx(Ze,{}),e.jsx(r,{children:"Right"})]})}function C(){let[o,t]=a.useState(!1);return e.jsx(et,{open:o,onOpenChange:t,button:e.jsx(s,{children:"Open Menu"}),children:e.jsxs(n,{padding:"$2",gap:"$2",children:[e.jsx(r,{children:"Item 1"}),e.jsx(r,{children:"Item 2"})]})})}function j(){return e.jsx(tt,{})}function w(){return e.jsx(nt,{children:e.jsxs(n,{children:[e.jsx(ot,{event:{id:"toast-1",duration:3e3,title:"Success",message:"Operation completed successfully.",isHandledNatively:!1,viewportName:"viewport"}}),e.jsx(rt,{name:"viewport"})]})})}function $(){return e.jsx(n,{gap:"$10",padding:"$10",children:e.jsx(st,{content:"This is a tooltip",children:e.jsx(s,{children:"Hover me"})})})}function N(){return e.jsx(Re,{width:300,height:200,children:e.jsx(at,{source:{uri:"https://www.w3schools.com/html/mov_bbb.mp4"},origWidth:320,origHeight:176})})}i.__docgenInfo={description:"",methods:[],displayName:"Test_Badge"};c.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonNormal"};u.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonContrast"};d.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonOutlined"};l.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonInverse"};p.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonLink"};m.__docgenInfo={description:"",methods:[],displayName:"Test_ButtonSwitch"};T.__docgenInfo={description:"",methods:[],displayName:"Test_Checkbox"};g.__docgenInfo={description:"",methods:[],displayName:"Test_Dialog"};h.__docgenInfo={description:"",methods:[],displayName:"Test_DialogConfirm"};_.__docgenInfo={description:"",methods:[],displayName:"Test_Dropdown"};f.__docgenInfo={description:"",methods:[],displayName:"Test_HomeAction"};x.__docgenInfo={description:"",methods:[],displayName:"Test_Horizontal"};B.__docgenInfo={description:"",methods:[],displayName:"Test_HorizontalText"};k.__docgenInfo={description:"",methods:[],displayName:"Test_Image"};S.__docgenInfo={description:"",methods:[],displayName:"Test_Pad"};C.__docgenInfo={description:"",methods:[],displayName:"Test_PopoverMenu"};j.__docgenInfo={description:"",methods:[],displayName:"Test_ThemeSwitch"};w.__docgenInfo={description:"",methods:[],displayName:"Test_Toast"};$.__docgenInfo={description:"",methods:[],displayName:"Test_Tooltip"};N.__docgenInfo={description:"",methods:[],displayName:"Test_Video"};var v,b,y;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`function Test_Badge() {
  return <T.YStack gap="$4">
      <ui.Badge>{"Default Badge"}</ui.Badge>
      <ui.Badge color="$red10" backgroundColor="$red2">{"Red Badge"}</ui.Badge>
    </T.YStack>;
}`,...(y=(b=i.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var D,Y,H;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`function Test_ButtonNormal() {
  return <T.YStack gap="$4">
      <ui.ButtonNormal>{"Normal Button"}</ui.ButtonNormal>
      <ui.ButtonNormal color="$blue10" backgroundColor="$blue2">{"Colored Button"}</ui.ButtonNormal>
    </T.YStack>;
}`,...(H=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:H.source}}};var P,V,A;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`function Test_ButtonContrast() {
  return <T.YStack gap="$4"><ui.ButtonContrast>{"Contrast Button"}</ui.ButtonContrast></T.YStack>;
}`,...(A=(V=u.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var L,R,z;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`function Test_ButtonOutlined() {
  return <T.YStack gap="$4"><ui.ButtonOutlined>{"Outlined Button"}</ui.ButtonOutlined></T.YStack>;
}`,...(z=(R=d.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};var M,X,q;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`function Test_ButtonInverse() {
  return <T.YStack gap="$4" backgroundColor="$black" padding="$4"><ui.ButtonInverse>{"Inverse Button"}</ui.ButtonInverse></T.YStack>;
}`,...(q=(X=l.parameters)==null?void 0:X.docs)==null?void 0:q.source}}};var W,E,F;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`function Test_ButtonLink() {
  return <T.YStack gap="$4">
      <ui.ButtonLink href="#">{"Link Button"}</ui.ButtonLink>
      <ui.ButtonLink disabled={true}>{"Disabled Link"}</ui.ButtonLink>
    </T.YStack>;
}`,...(F=(E=p.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};var G,J,K;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`function Test_ButtonSwitch() {
  let [checked, setChecked] = React.useState(false);
  return <T.YStack gap="$4">
      <ui.ButtonSwitch checked={checked} setChecked={setChecked} color="$yellow10" backgroundColor="$gray5" iconOn={require("@tamagui/lucide-icons").Sun} iconOff={require("@tamagui/lucide-icons").Moon} />
    </T.YStack>;
}`,...(K=(J=m.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,U,Z;T.parameters={...T.parameters,docs:{...(Q=T.parameters)==null?void 0:Q.docs,source:{originalSource:`function Test_Checkbox() {
  let [checked, setChecked] = React.useState(false);
  return <T.XStack gap="$4" alignItems="center">
      <ui.Checkbox checked={checked} onCheckedChange={setChecked} />
      <T.Text>{"Check me"}</T.Text>
    </T.XStack>;
}`,...(Z=(U=T.parameters)==null?void 0:U.docs)==null?void 0:Z.source}}};var ee,te,ne;g.parameters={...g.parameters,docs:{...(ee=g.parameters)==null?void 0:ee.docs,source:{originalSource:`function Test_Dialog() {
  let [open, setOpen] = React.useState(false);
  return <T.YStack>
      <ui.ButtonNormal onPress={function () {
      setOpen(true);
    }}>{"Open Dialog"}
      </ui.ButtonNormal>
      <ui.Dialog open={open} onOpenChange={setOpen} title="Dialog Title" description="This is the dialog description.">
        <T.Text>{"Dialog Content"}</T.Text>
        <ui.ButtonNormal onPress={function () {
        setOpen(false);
      }} marginTop="$4">{"Close"}
        </ui.ButtonNormal>
      </ui.Dialog>
    </T.YStack>;
}`,...(ne=(te=g.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var oe,re,se;h.parameters={...h.parameters,docs:{...(oe=h.parameters)==null?void 0:oe.docs,source:{originalSource:`function Test_DialogConfirm() {
  let [open, setOpen] = React.useState(false);
  return <T.YStack>
      <ui.ButtonNormal onPress={function () {
      setOpen(true);
    }}>{"Open Confirm Dialog"}
      </ui.ButtonNormal>
      <ui.DialogConfirm open={open} onOpenChange={setOpen} title="Confirm Action" description="Are you sure you want to proceed?" onConfirm={function () {
      alert("Confirmed");
      setOpen(false);
    }} onCancel={function () {
      setOpen(false);
    }} />
    </T.YStack>;
}`,...(se=(re=h.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var ae,ie,ce;_.parameters={..._.parameters,docs:{...(ae=_.parameters)==null?void 0:ae.docs,source:{originalSource:`function Test_Dropdown() {
  let [val, setVal] = React.useState("apple");
  return <ui.Dropdown value={val} onValueChange={setVal} options={[{
    "name": "apple",
    "title": "Apple"
  }, {
    "name": "banana",
    "title": "Banana"
  }, {
    "name": "orange",
    "title": "Orange"
  }]} />;
}`,...(ce=(ie=_.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var ue,de,le;f.parameters={...f.parameters,docs:{...(ue=f.parameters)==null?void 0:ue.docs,source:{originalSource:`function Test_HomeAction() {
  return <ui.HomeAction href="/" />;
}`,...(le=(de=f.parameters)==null?void 0:de.docs)==null?void 0:le.source}}};var pe,me,Te;x.parameters={...x.parameters,docs:{...(pe=x.parameters)==null?void 0:pe.docs,source:{originalSource:`function Test_Horizontal() {
  return <T.YStack gap="$4" width={200}>
      <T.Text>{"Above"}</T.Text>
      <ui.Horizontal />
      <T.Text>{"Below"}</T.Text>
    </T.YStack>;
}`,...(Te=(me=x.parameters)==null?void 0:me.docs)==null?void 0:Te.source}}};var ge,he,_e;B.parameters={...B.parameters,docs:{...(ge=B.parameters)==null?void 0:ge.docs,source:{originalSource:`function Test_HorizontalText() {
  return <T.YStack gap="$4" width={300}>
      <T.Text>{"Above"}</T.Text>
      <ui.HorizontalText text="OR" />
      <T.Text>{"Below"}</T.Text>
    </T.YStack>;
}`,...(_e=(he=B.parameters)==null?void 0:he.docs)==null?void 0:_e.source}}};var fe,xe,Be;k.parameters={...k.parameters,docs:{...(fe=k.parameters)==null?void 0:fe.docs,source:{originalSource:`function Test_Image() {
  return <T.View width={300} height={200}>
      <ui.Image source={{
      "uri": "https://placehold.co/600x400"
    }} origWidth={600} origHeight={400} />
    </T.View>;
}`,...(Be=(xe=k.parameters)==null?void 0:xe.docs)==null?void 0:Be.source}}};var ke,Se,Ce;S.parameters={...S.parameters,docs:{...(ke=S.parameters)==null?void 0:ke.docs,source:{originalSource:`function Test_Pad() {
  return <T.XStack height={50} backgroundColor="$gray5">
      <T.Text>{"Left"}</T.Text>
      <ui.Pad />
      <T.Text>{"Right"}</T.Text>
    </T.XStack>;
}`,...(Ce=(Se=S.parameters)==null?void 0:Se.docs)==null?void 0:Ce.source}}};var je,we,$e;C.parameters={...C.parameters,docs:{...(je=C.parameters)==null?void 0:je.docs,source:{originalSource:`function Test_PopoverMenu() {
  let [open, setOpen] = React.useState(false);
  return <ui.PopoverMenu open={open} onOpenChange={setOpen} button={<ui.ButtonNormal>{"Open Menu"}</ui.ButtonNormal>}>
      <T.YStack padding="$2" gap="$2"><T.Text>{"Item 1"}</T.Text><T.Text>{"Item 2"}</T.Text></T.YStack>
    </ui.PopoverMenu>;
}`,...($e=(we=C.parameters)==null?void 0:we.docs)==null?void 0:$e.source}}};var Ne,Oe,Ie;j.parameters={...j.parameters,docs:{...(Ne=j.parameters)==null?void 0:Ne.docs,source:{originalSource:`function Test_ThemeSwitch() {
  return <ui.ThemeSwitch />;
}`,...(Ie=(Oe=j.parameters)==null?void 0:Oe.docs)==null?void 0:Ie.source}}};var ve,be,ye;w.parameters={...w.parameters,docs:{...(ve=w.parameters)==null?void 0:ve.docs,source:{originalSource:`function Test_Toast() {
  return <TToast.ToastProvider>
      <T.YStack>
        <ui.Toast event={{
        "id": "toast-1",
        "duration": 3000,
        "title": "Success",
        "message": "Operation completed successfully.",
        "isHandledNatively": false,
        "viewportName": "viewport"
      }} />
        <TToast.ToastViewport name="viewport" />
      </T.YStack>
    </TToast.ToastProvider>;
}`,...(ye=(be=w.parameters)==null?void 0:be.docs)==null?void 0:ye.source}}};var De,Ye,He;$.parameters={...$.parameters,docs:{...(De=$.parameters)==null?void 0:De.docs,source:{originalSource:`function Test_Tooltip() {
  return <T.YStack gap="$10" padding="$10">
      <ui.Tooltip content="This is a tooltip"><ui.ButtonNormal>{"Hover me"}</ui.ButtonNormal></ui.Tooltip>
    </T.YStack>;
}`,...(He=(Ye=$.parameters)==null?void 0:Ye.docs)==null?void 0:He.source}}};var Pe,Ve,Ae;N.parameters={...N.parameters,docs:{...(Pe=N.parameters)==null?void 0:Pe.docs,source:{originalSource:`function Test_Video() {
  return <T.View width={300} height={200}>
      <ui.Video source={{
      "uri": "https://www.w3schools.com/html/mov_bbb.mp4"
    }} origWidth={320} origHeight={176} />
    </T.View>;
}`,...(Ae=(Ve=N.parameters)==null?void 0:Ve.docs)==null?void 0:Ae.source}}};const Tt=["Test_Badge","Test_ButtonNormal","Test_ButtonContrast","Test_ButtonOutlined","Test_ButtonInverse","Test_ButtonLink","Test_ButtonSwitch","Test_Checkbox","Test_Dialog","Test_DialogConfirm","Test_Dropdown","Test_HomeAction","Test_Horizontal","Test_HorizontalText","Test_Image","Test_Pad","Test_PopoverMenu","Test_ThemeSwitch","Test_Toast","Test_Tooltip","Test_Video"];export{i as Test_Badge,u as Test_ButtonContrast,l as Test_ButtonInverse,p as Test_ButtonLink,c as Test_ButtonNormal,d as Test_ButtonOutlined,m as Test_ButtonSwitch,T as Test_Checkbox,g as Test_Dialog,h as Test_DialogConfirm,_ as Test_Dropdown,f as Test_HomeAction,x as Test_Horizontal,B as Test_HorizontalText,k as Test_Image,S as Test_Pad,C as Test_PopoverMenu,j as Test_ThemeSwitch,w as Test_Toast,$ as Test_Tooltip,N as Test_Video,Tt as __namedExportsOrder,mt as default};
