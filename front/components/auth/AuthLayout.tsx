import Image from "next/image";

interface AuthLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function AuthLayout({ title, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col desktop:flex-row">
      <header className="flex justify-center rounded-b-control bg-grey-900 px-s500 py-s300 desktop:hidden">
        <Image
          src="/images/logo-large.svg"
          alt="Finance"
          width={122}
          height={22}
          priority
        />
      </header>

      <aside className="hidden p-s250 desktop:sticky desktop:top-0 desktop:block desktop:h-dvh desktop:w-5/12 desktop:max-w-auth-panel desktop:shrink-0">
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-grey-900 p-s500 text-white">
          <Image
            src="/images/illustration-authentication.svg"
            alt=""
            fill
            loading="eager"
            className="object-cover"
          />
          <Image
            src="/images/logo-large.svg"
            alt="Finance"
            width={122}
            height={22}
            className="relative"
          />
          <div className="relative flex flex-col gap-s300">
            <p className="text-preset-1">
              Keep track of your money <br />
              and save for your future
            </p>
            <p>
              Personal finance app puts you in control of your spending. Track
              transactions, set budgets, and add to savings pots easily.
            </p>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-s200 py-s300 tablet:px-s500 tablet:py-s400">
        <div className="flex w-full max-w-auth-card flex-col gap-s400 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
          <h1 className="text-preset-1">{title}</h1>
          {children}
        </div>
      </main>
    </div>
  );
}
