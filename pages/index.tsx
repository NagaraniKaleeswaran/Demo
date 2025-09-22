import EmailTable from "../components/EmailTable";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Email Records Demo</h1>
      <EmailTable />
    </main>
  );
}
