import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs?: Breadcrumb[];
}

export default function PageBanner({
  title,
  breadcrumbs = [],
}: PageBannerProps) {
  return (
    <section className="bg-[#f5f7fb]">
      <div className="px-6 lg:px-14 py-3">
        <h1 className="text-[22px] font-bold text-[#1e3a8a]">
          {title}
        </h1>

        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}

              {index !== breadcrumbs.length - 1 && (
                <span>&gt;</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}