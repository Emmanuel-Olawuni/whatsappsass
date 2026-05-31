import { Card } from '@/Components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@headlessui/react';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({
    business,
    stats,
    products_count,
}: {
    business: {
        id: number;
        name: string;
        email: string;
        phone: string;
    };
    stats: {
        total_orders: number;
        total_revenue: number;
        total_customers: number;
        whatsapp_connected: boolean;
    };
    products_count: number;
}) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="px-2 py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:px-12 lg:grid-cols-4">
                        <Card className="p-6">
                            <h3 className="text-sm font-medium text-gray-500">
                                Total Orders
                            </h3>
                            <p className="mt-2 text-3xl font-bold">
                                {stats.total_orders}
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-sm font-medium text-gray-500">
                                Total Revenue
                            </h3>
                            <p className="mt-2 text-3xl font-bold">
                                ₦{stats.total_revenue}
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-sm font-medium text-gray-500">
                                Customers
                            </h3>
                            <p className="mt-2 text-3xl font-bold">
                                {stats.total_customers}
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className={`text-sm font-medium text-gray-500`}>
                                WhatsApp
                            </h3>
                            <p
                                className={`mt-2 text-3xl font-bold ${stats.whatsapp_connected ? 'text-green-600' : 'text-red-600'}`}
                            >
                                {stats.whatsapp_connected
                                    ? 'Connected'
                                    : 'Not Connected'}
                            </p>

                            {stats.whatsapp_connected ? null : (
                                <Button className="mt-4 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700">
                                    Connect WhatsApp
                                </Button>
                            )}
                        </Card>
                    </div>
                </div>

                {/* product cards  */}
                <div className="mx-auto mt-10 max-w-7xl sm:px-6 lg:px-8">
                    <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-gray-200">
                        Your Products
                    </h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="p-6">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-500">
                                No of Products
                            </h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                {products_count} Products
                            </p>

                            <Button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                                <Link href={route('products.index')}>
                                    View Products
                                </Link>
                            </Button>
                        </Card>
                        {/* Add more product cards as needed */}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
