import{j as e,V as f,u as x,Y as s}from"./iframe-CpJREnKf.js";import{u as _,H as T}from"./Headings-BHuqogkP.js";import"./preload-helper-C1FmrZbK.js";const u=({colors:t,...n})=>e.jsx(f,{...n,style:[n.style,{background:`linear-gradient(to right, ${t.join(", ")})`,width:"100%",height:"100%"}]});u.__docgenInfo={description:"",methods:[],displayName:"LinearGradient"};function m({style:t,meta:n,themeColors:h,themeColorsDark:p,containerProps:y,...g}){let o=_(),a=x(),k=((o=="dark"?p:null)||h).map(function(i){return a[i]?a[i].val:null});return e.jsx(u,{colors:k,style:{overflow:"hidden",position:"absolute",top:0,bottom:0,left:0,right:0,...t},...g},o)}m.__docgenInfo={description:"",methods:[],displayName:"BackgroundLinearGradient"};const B={title:"Components/ui-background",tags:["autodoc"]};function r(){return e.jsxs(s,{width:300,height:200,overflow:"hidden",borderRadius:"$4",position:"relative",children:[e.jsx(m,{themeColors:["$blue10","$purple10"],themeColorsDark:["$blue2","$purple2"],start:{x:0,y:0},end:{x:1,y:1}}),e.jsx(s,{flex:1,alignItems:"center",justifyContent:"center",children:e.jsx(T,{color:"white",children:"Gradient Background"})})]})}r.__docgenInfo={description:"",methods:[],displayName:"Test_BackgroundLinearGradient"};var d,c,l;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`function Test_BackgroundLinearGradient() {
  return <T.YStack width={300} height={200} overflow="hidden" borderRadius="$4" position="relative">
      <ui_background.BackgroundLinearGradient themeColors={["$blue10", "$purple10"]} themeColorsDark={["$blue2", "$purple2"]} start={{
      "x": 0,
      "y": 0
    }} end={{
      "x": 1,
      "y": 1
    }} />
      <T.YStack flex={1} alignItems="center" justifyContent="center"><T.H4 color="white">{"Gradient Background"}</T.H4></T.YStack>
    </T.YStack>;
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};const w=["Test_BackgroundLinearGradient"];export{r as Test_BackgroundLinearGradient,w as __namedExportsOrder,B as default};
