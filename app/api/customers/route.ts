import { NextResponse } from 'next/server';import { customer, transactions, spending } from '@/lib/data';
export function GET(){return NextResponse.json({ customer, transactions, spending, generatedAt: new Date().toISOString(), demoOnly: true })}
