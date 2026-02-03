import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Add video fetching logic
    return NextResponse.json({ id: params.id })
  } catch (error) {
    return NextResponse.json({ error: 'Video not found' }, { status: 404 })
  }
}
