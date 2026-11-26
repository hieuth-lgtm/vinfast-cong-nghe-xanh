import { loginAction } from "@/app/admin/(auth)/login/actions";

type SearchParams = Promise<{ callbackUrl?: string; error?: string }>;

export default async function AdminLoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-5">
      <form action={loginAction} className="w-full max-w-md space-y-4 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Đăng nhập quản trị</h1>
        {params.error ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">Email hoặc mật khẩu không đúng.</p>
        ) : null}
        <input type="hidden" name="callbackUrl" value={params.callbackUrl || "/admin"} />
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Email</span>
          <input name="email" type="email" required className="field" defaultValue="admin@vinfastcongnghexanh.vn" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Mật khẩu</span>
          <input name="password" type="password" required className="field" />
        </label>
        <button className="w-full rounded-xl bg-[#1464f4] px-4 py-3 text-sm font-semibold text-white">
          Đăng nhập
        </button>
      </form>
    </div>
  );
}
