export function grantIntimacyGrowth(s,requested,at=Date.now()){
 if(s.publicFeatures?.growth===false)return 0
 const day=new Date(at+8*3600000).toISOString().slice(0,10),g=s.lewdnessGrowth?.day===day?{...s.lewdnessGrowth}:{day,amount:0}
 const gain=Math.max(0,Math.min(Number(requested)||0,10-(Number(g.amount)||0),100-(Number(s.lewdness??s.intimacyTendency)||0)))
 s.lewdness=Math.round(Math.min(100,Math.max(0,Number(s.lewdness??s.intimacyTendency)||0)+gain)*10)/10;s.intimacyTendency=s.lewdness
 s.lewdnessGrowth={day,amount:Math.round(((Number(g.amount)||0)+gain)*10)/10};return gain
}
