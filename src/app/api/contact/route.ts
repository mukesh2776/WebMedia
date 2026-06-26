import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      '';

    if (!accessKey) {
      return NextResponse.json(
        {
          success: false,
          message: 'Web3Forms access key is not configured.',
        },
        { status: 500 }
      );
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...body,
        access_key: accessKey,
      }),
    });

    const data = await response.json().catch(() => null);

    if (response.ok && data?.success) {
      return NextResponse.json(data, { status: 200 });
    }

    return NextResponse.json(
      {
        success: false,
        message: data?.message || 'Submission failed. Please try again later.',
      },
      { status: response.status || 500 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Network error. Please try again later.',
      },
      { status: 500 }
    );
  }
}
