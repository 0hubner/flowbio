import { prisma } from "@/lib/prisma";

export default async function PublicPage({
  params,
}: {
  params: { username: string };
}) {
  const user = await prisma.user.findUnique({
    where: { username: params.username },
    include: { links: true },
  });

  if (!user) return <div>Usuário não encontrado</div>;

  return (
    <div className="min-h-screen flex flex-col items-center p-10">
      <h1 className="text-2xl font-bold">{user.username}</h1>
      <p>{user.bio}</p>

      <div className="mt-6 space-y-4">
        {user.links
          .filter(l => l.active)
          .map(link => (
            <a
              key={link.id}
              href={link.url}
              className="block bg-black text-white px-4 py-2 rounded"
            >
              {link.title}
            </a>
          ))}
      </div>
    </div>
  );
}