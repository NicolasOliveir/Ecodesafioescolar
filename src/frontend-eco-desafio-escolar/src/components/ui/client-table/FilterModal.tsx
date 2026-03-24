import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

interface FilterModalProps {
    columnName: string;
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (value: string) => void;
}

export function FilterModal({
    columnName,
    isOpen,
    onClose,
    onSubmit,
}: FilterModalProps) {
    const [filterValue, setFilterValue] = useState('');

    const handleSubmit = () => {
        onSubmit(filterValue);
        onClose();
        setFilterValue('');
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Filtrar por {columnName}</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    <Input
                        placeholder={`Valor para ${columnName}...`}
                        value={filterValue}
                        onChange={(e) => setFilterValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    />
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button onClick={handleSubmit}>Aplicar Filtro</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}