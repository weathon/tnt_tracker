import {stateResponse} from "@/lib/food-response";
import { NextResponse } from "next/server";
import { readState, updateState } from "@/lib/store";
import { dayStartTimeSchema } from "@/lib/validation";
export const dynamic="force-dynamic";
export async function GET(){try{return stateResponse(await readState())}catch(error){return NextResponse.json({error:error instanceof Error?error.message:"Could not read tracker data"},{status:500})}}
export async function PATCH(r:Request){try{const body=await r.json();const dayStartTime=dayStartTimeSchema.parse(body?.dayStartTime);return stateResponse(await updateState(s=>{s.dayStartTime=dayStartTime}))}catch(error){return NextResponse.json({error:error instanceof Error?error.message:"Invalid settings"},{status:400})}}
