import { StatCard } from "@/components/stat-card";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

// TODO: remove mock data
const revenueData = [
  { month: "Jan", revenue: 12400 },
  { month: "Feb", revenue: 15200 },
  { month: "Mar", revenue: 18100 },
  { month: "Apr", revenue: 21500 },
  { month: "May", revenue: 24800 },
  { month: "Jun", revenue: 28300 },
];

const ordersData = [
  { month: "Jan", orders: 45 },
  { month: "Feb", orders: 52 },
  { month: "Mar", orders: 61 },
  { month: "Apr", orders: 73 },
  { month: "May", orders: 85 },
  { month: "Jun", orders: 97 },
];

const recentOrders = [
  { id: "#ORD-001", customer: "Ahmad Khan", product: "Pink Salt Lamp", amount: "$45.00", status: "completed" },
  { id: "#ORD-002", customer: "Sarah Ahmed", product: "Edible Salt 1kg", amount: "$12.50", status: "pending" },
  { id: "#ORD-003", customer: "John Smith", product: "Cooking Block", amount: "$35.00", status: "completed" },
  { id: "#ORD-004", customer: "Maria Garcia", product: "Bath Crystals", amount: "$28.00", status: "processing" },
  { id: "#ORD-005", customer: "David Chen", product: "Salt Lamp Set", amount: "$120.00", status: "completed" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">Welcome to Dr Abdul PHS Admin Dashboard</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$45,231"
          icon={DollarSign}
          trend="20.1% from last month"
          trendUp={true}
        />
        <StatCard
          title="Total Orders"
          value="413"
          icon={ShoppingCart}
          trend="12.5% from last month"
          trendUp={true}
        />
        <StatCard
          title="Products"
          value="86"
          icon={Package}
          trend="4 new this month"
          trendUp={true}
        />
        <StatCard
          title="Customers"
          value="2,845"
          icon={Users}
          trend="8.2% from last month"
          trendUp={true}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ordersData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="orders" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={order.status === "completed" ? "default" : order.status === "pending" ? "secondary" : "outline"}
                      data-testid={`badge-status-${order.id}`}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
