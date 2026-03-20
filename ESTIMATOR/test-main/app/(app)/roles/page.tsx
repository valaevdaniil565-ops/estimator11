import Link from 'next/link';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function RolesPage() {
  return (
    <div>
      <PageHeader
        title="Роли и ставки"
        subtitle="Настройка команды проекта"
        actionLabel="К проектам"
        actionHref="/projects"
      />

      <Card>
        <CardHeader>
          <CardTitle>Роли</CardTitle>
          <CardDescription>Здесь будут роли команды и их ставки.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <p>Пока ролей нет.</p>

          <Link href="/projects">
            <Button>Перейти к проектам</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}