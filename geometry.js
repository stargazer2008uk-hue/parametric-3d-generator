/* Geometry uses millimeters and outward-facing triangle winding. */
(function(root){
function mesh(kind,a,b,h,f){
 if(![a,b,h].every(x=>Number.isFinite(x)&&x>0)||a>250||b>250||h>100)throw Error('Enter positive dimensions within the displayed limits.');
 if(kind==='hex'&&(!Number.isFinite(f)||f<=0||f>=h))throw Error('Floor thickness must be greater than zero and less than total height.');
 if(!['hex','plate'].includes(kind))throw Error('Unknown model type.');
 const t=[],tri=(a,b,c)=>t.push([a,b,c]),quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)},ring=(r,z)=>Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3),r*Math.sin(i*Math.PI/3),z]);
 const cap=(p,z,up)=>p.forEach((v,i)=>{let w=p[(i+1)%p.length];up?tri([0,0,z],v,w):tri([0,0,z],w,v)});
 const sides=(lo,hi,inward=false)=>lo.forEach((v,i)=>{let j=(i+1)%lo.length;inward?quad(v,hi[i],hi[j],lo[j]):quad(v,lo[j],hi[j],hi[i])});
 if(kind==='hex'){
 const ri=a/Math.sqrt(3),ro=(a+2*b)/Math.sqrt(3),ob=ring(ro,0),ot=ring(ro,h),ib=ring(ri,f),it=ring(ri,h);
 cap(ob,0,false);sides(ob,ot);sides(ib,it,true);cap(ib,f,true);ot.forEach((v,i)=>{let j=(i+1)%6;quad(v,ot[j],it[j],it[i])});
 }else{const rect=z=>[[-a/2,-b/2,z],[a/2,-b/2,z],[a/2,b/2,z],[-a/2,b/2,z]];let lo=rect(0),hi=rect(h);cap(lo,0,false);cap(hi,h,true);sides(lo,hi);}
 return t;
}
function stl(t){const fmt=p=>p.map(x=>x.toFixed(6)).join(' ');return 'solid parametric_part\n'+t.map(([a,b,c])=>{let u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);return ' facet normal '+fmt(n.map(x=>x/l))+'\n  outer loop\n'+[a,b,c].map(p=>'   vertex '+fmt(p)).join('\n')+'\n  endloop\n endfacet';}).join('\n')+'\nendsolid parametric_part\n';}
root.Geometry={mesh,stl};if(typeof module!=='undefined')module.exports=root.Geometry;
})(typeof window==='undefined'?globalThis:window);
