import Link from "next/link";

function FooterSection() {
  return (
    <footer className="w-full bg-gray-100">
      <div className="container border-t border-t-slate-200">
        <h2 className="sr-only">Le bas de la page</h2>
        <div className="text-center py-4">
          <p className="text-gray-500 !text-xs font-bold">
            Made proudly in Tunisia by{" "}
            <Link
              href="https://github.com/erijturki"
              className="hover:text-yellow-brand transition"
            >
              Erij Turki
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
