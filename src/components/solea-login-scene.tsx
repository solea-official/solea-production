"use client";

/** Visual-only introduction; the real login form remains in admin.tsx. */
export function SoleaLoginScene() {
  return (
    <div className="solea-login-scene" aria-hidden="true">
      <div className="solea-bag-walk">
        <img
          className="solea-bag-character"
          src="/media/solea-bag-character.gif"
          alt=""
          width={443}
          height={443}
          draggable={false}
        />
      </div>
      <div className="solea-login-sparkles"><i/><i/><i/><i/></div>
    </div>
  );
}
