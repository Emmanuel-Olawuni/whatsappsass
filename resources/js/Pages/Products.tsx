import { DataTableDemo } from '@/Components/abstractUi/ProductTable';
import { Button } from '@/Components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/Components/ui/dialog';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

type ProductsProps = {
    id: number;
    name: string;
    price: number;
    compare_at_price?: number;
    description?: string;
    stock_quantity?: number;
    image?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export default function Products({ products }: { products: ProductsProps[] }) {
    const [open, setOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<ProductsProps | null>(
        null,
    );

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        price: '',
        compare_at_price: '',
        description: '',
        stock_quantity: '',
        image: null as File | null,
        is_active: 'active',
    });

    const openCreateDialog = () => {
        setEditingProduct(null);
        reset();
        setOpen(true);
    };

    const openEditDialog = (product: ProductsProps) => {
        setEditingProduct(product);
        setData({
            name: product.name,
            price: product.price.toString(),
            compare_at_price: product.compare_at_price?.toString() || '',
            description: product.description || '',
            stock_quantity: product.stock_quantity?.toString() || '',
            image: null,
            is_active: product.is_active ? 'active' : 'inactive',
        });
        setOpen(true);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (editingProduct) {
            post(route('products.update', editingProduct.id), {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setOpen(false);
                    setEditingProduct(null);
                },
            });
        } else {
            post(route('products.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    setOpen(false);
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('products.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Products
                </h2>
            }
        >
            <Head title="Products" />

            <div className="px-2 py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div>
                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                                    onClick={openCreateDialog}
                                >
                                    Add New Products
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <form onSubmit={submit}>
                                    <DialogHeader className="mb-4">
                                        <DialogTitle>
                                            {editingProduct
                                                ? 'Edit Product'
                                                : 'Add New Product'}
                                        </DialogTitle>
                                        <DialogDescription>
                                            {editingProduct
                                                ? 'Update the product details below.'
                                                : 'Enter the product details below.'}
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4">
                                        <div className="grid gap-3">
                                            <Label htmlFor="name-1">Name</Label>
                                            <Input
                                                id="name-1"
                                                name="name"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nike Shoes"
                                            />
                                            {errors.name && (
                                                <span className="text-sm text-red-600">
                                                    {errors.name}
                                                </span>
                                            )}
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="price-1">
                                                Price
                                            </Label>
                                            <Input
                                                id="price-1"
                                                name="price"
                                                type="number"
                                                step="0.01"
                                                value={data.price}
                                                onChange={(e) =>
                                                    setData(
                                                        'price',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="5000"
                                            />
                                            {errors.price && (
                                                <span className="text-sm text-red-600">
                                                    {errors.price}
                                                </span>
                                            )}
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="price-1">
                                                Compared at Price{' '}
                                                <span className="text-sm text-gray-500">
                                                    (Optional)
                                                </span>
                                            </Label>
                                            <Input
                                                id="compared_at_price"
                                                name="compare_at_price"
                                                type="number"
                                                step="0.01"
                                                value={data.compare_at_price}
                                                onChange={(e) =>
                                                    setData(
                                                        'compare_at_price',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="5000"
                                            />
                                            {errors.compare_at_price && (
                                                <span className="text-sm text-red-600">
                                                    {errors.compare_at_price}
                                                </span>
                                            )}
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="description-1">
                                                Description
                                            </Label>
                                            <Input
                                                id="description-1"
                                                name="description"
                                                value={data.description}
                                                onChange={(e) =>
                                                    setData(
                                                        'description',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Comfortable running shoes"
                                            />
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="stock-1">
                                                Stock Quantity
                                            </Label>
                                            <Input
                                                id="stock-1"
                                                name="stock_quantity"
                                                type="number"
                                                value={data.stock_quantity}
                                                onChange={(e) =>
                                                    setData(
                                                        'stock_quantity',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="20"
                                            />
                                            {errors.stock_quantity && (
                                                <span className="text-sm text-red-600">
                                                    {errors.stock_quantity}
                                                </span>
                                            )}
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="image-1">
                                                Image{' '}
                                                {editingProduct &&
                                                    '(Leave empty to keep current)'}
                                            </Label>
                                            <Input
                                                id="image-1"
                                                name="image"
                                                type="file"
                                                onChange={(e) =>
                                                    setData(
                                                        'image',
                                                        e.target.files?.[0] ||
                                                            null,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="is-active-1">
                                                Active
                                            </Label>
                                            <Select
                                                value={data.is_active}
                                                onValueChange={(value) =>
                                                    setData('is_active', value)
                                                }
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Choose One" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="active">
                                                        Active
                                                    </SelectItem>
                                                    <SelectItem value="inactive">
                                                        Inactive
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <DialogFooter className="mt-4">
                                        <DialogClose asChild>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => {
                                                    reset();
                                                    setEditingProduct(null);
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                        </DialogClose>
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                        >
                                            {processing
                                                ? 'Saving...'
                                                : editingProduct
                                                  ? 'Update Product'
                                                  : 'Save changes'}
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="py-5">
                        <DataTableDemo
                            products={products}
                            onEdit={openEditDialog}
                            onDelete={handleDelete}
                        />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
