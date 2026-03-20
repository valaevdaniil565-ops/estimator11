import Link from 'next/link';
import { FolderOpen } from 'lucide-react';
import { EmptyState } from '@/components/layout/empty-state';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type Project = {
  id: string;
  name: string;
  client: string;
  status: string;
  hours: number;
  cost: number;
};

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch('http://127.0.0.1:8001/projects', {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Ошибка загрузки проектов: ${res.status}`);
    }

    return res.json();
  } catch (error) {
    console.error('Не удалось загрузить проекты:', error);
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <PageHeader
        title="Проекты"
        subtitle="Список проектов из базы"
        actionLabel="К ролям"
        actionHref="/roles"
      />

      <Card>
        <CardHeader>
          <CardTitle>Проекты</CardTitle>
          <CardDescription>Данные загружаются из FastAPI.</CardDescription>
        </CardHeader>

        <CardContent>
          {projects.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Название</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Недели</TableHead>
                  <TableHead className="text-right">Стоимость</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-medium">
                      <Link href="/projects" className="hover:underline">
                        {project.name}
                      </Link>
                    </TableCell>
                    <TableCell>{project.client}</TableCell>
                    <TableCell>{project.status}</TableCell>
                    <TableCell className="text-right">{project.hours}</TableCell>
                    <TableCell className="text-right">
                      {Number(project.cost).toLocaleString('ru-RU')} ₽
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title="Нет проектов"
              description="База пустая или backend не отвечает."
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}