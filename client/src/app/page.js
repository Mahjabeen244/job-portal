import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <h1>Welcome to Job Portal</h1>
      <p style={{ margin: "14px 0" }}>
        Find your dream job or hire the right person.
      </p>
      <Link href="/register">Get started</Link>
    </div>
  );
}
