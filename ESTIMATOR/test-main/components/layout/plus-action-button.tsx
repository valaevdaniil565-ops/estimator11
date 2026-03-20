'use client';

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

type PlusActionButtonProps = {
  label: string;
};

export function PlusActionButton({ label }: PlusActionButtonProps) {
  async function handleClick() {
    const text = window.prompt('Вставьте описание проекта:');

    if (!text || !text.trim()) return;

    try {
      const res = await fetch('http://127.0.0.1:8001/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(`Ошибка: ${data.error || 'Не удалось выполнить расчёт'}`);
        return;
      }

      alert('Проект успешно создан');
      window.location.href = '/projects';
    } catch {
      alert('Ошибка запроса к backend');
    }
  }

  return (
    <Button onClick={handleClick} className="gap-2 self-start">
      <Plus className="h-4 w-4" />
      {label}
    </Button>
  );
}