import { NextRequest, NextResponse } from 'next/server'
import { COURSES_DATA } from '@/utils/contentData'

export async function GET() {
  try {
    return NextResponse.json(COURSES_DATA)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // Add video validation and saving logic here
    return NextResponse.json({ success: true, data: body })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save video' }, { status: 500 })
  }
}
