
"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";

export default function KakaoLoginButton() {
    return (
        <button
            onClick={() => signIn("kakao")}
            className="relative w-40 h-10 hover:opacity-90 transition-opacity"
        >
            <Image
                src="/images/img_kakao_login_large.png"
                alt="Kakao Login"
                fill
                className="object-contain"
                priority
            />
        </button>
    );
}
