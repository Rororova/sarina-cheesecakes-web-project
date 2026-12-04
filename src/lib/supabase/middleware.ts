import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    // Admin routes are no longer in the frontend (moved to separate admin app).
    // No auth checks needed — just pass through.
    return NextResponse.next({
        request: {
            headers: request.headers,
        },
    })
}
