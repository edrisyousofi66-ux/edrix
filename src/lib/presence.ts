import { createClient, SupabaseClient } from '@supabase/supabase-js';
let client:SupabaseClient|undefined;
export function connectPresence(onCount:(n:number)=>void,onStatus:(s:string)=>void){
 const url=import.meta.env.VITE_SUPABASE_URL as string|undefined, key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
 if(!url||!key){onStatus('Local preview · online service not configured');return ()=>{};}
 client=createClient(url,key); const channel=client.channel('edrix-world',{config:{presence:{key:crypto.randomUUID()}}});
 channel.on('presence',{event:'sync'},()=>onCount(Object.keys(channel.presenceState()).length));
 channel.subscribe(async status=>{onStatus(status==='SUBSCRIBED'?'Online service connected':status==='CHANNEL_ERROR'?'Connection unavailable':status);if(status==='SUBSCRIBED')await channel.track({online_at:new Date().toISOString()});});
 return ()=>{if(client&&channel)void client.removeChannel(channel)};
}
