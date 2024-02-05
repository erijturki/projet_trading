import Link from "next/link";

function FooterSection() {
  return (
    <footer className="w-full mt-auto py-2">
      <h2 className="sr-only">Le bas de la page</h2>
      <div className="text-right">
        <p className="text-gray-400 !text-xs">
          Made proudly in Tunisia by{" "}
          <Link
            href="https://tekru.net"
            target="_blank"
            className="hover:text-yellow-tekru transition"
          >
            Tekru Technologies
          </Link>
        </p>
      </div>
    </footer>
  );
}

export default FooterSection;
