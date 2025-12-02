import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Paper,
  Grid,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  IconButton,
  Divider,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Card,
  CardContent,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SendIcon from "@mui/icons-material/Send";
import SaveIcon from "@mui/icons-material/Save";
import HomeIcon from "@mui/icons-material/Home";

// NOTE: This file is meant as a single-file showcase of UI wireframes + React-MUI form
// layouts for each page. It uses functional components and simple local state to
// demonstrate forms, table layouts, and dashboard cards. Replace the mock handlers
// with real API calls in your app.

const serviceAreas = [
  "Baraghat",
  "Mandla",
  "Kanker",
  "Lormi",
  "Mangeli",
];

function TopBar({ title }) {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <HomeIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <Button color="inherit">Admin</Button>
      </Toolbar>
    </AppBar>
  );
}

export default function App() {
  const [page, setPage] = useState("OrderEstimate");

  return (
    <Box className="min-h-screen bg-gray-50">
      <TopBar title="Order Management System - Wireframes" />
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="subtitle1" mb={1}>
                Navigation
              </Typography>
              <Divider />
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2 }}>
                {[
                  "OrderEstimate",
                  "PendingOrders",
                  "Billing",
                  "PayBook",
                  "RawMaterial",
                  "Costing",
                  "AdminDashboard",
                  "EmployeePerformance",
                ].map((p) => (
                  <Button
                    key={p}
                    variant={page === p ? "contained" : "outlined"}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </Button>
                ))}
              </Box>
            </Paper>

            <Paper sx={{ mt: 2, p: 2 }}>
              <Typography variant="subtitle2">Service Areas</Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
                {serviceAreas.map((s) => (
                  <Chip key={s} label={s} />
                ))}
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={9}>
            {page === "OrderEstimate" && <OrderEstimate />}
            {page === "PendingOrders" && <PendingOrders />}
            {page === "Billing" && <BillingPage />}
            {page === "PayBook" && <PayBook />}
            {page === "RawMaterial" && <RawMaterial />}
            {page === "Costing" && <Costing />}
            {page === "AdminDashboard" && <AdminDashboard />}
            {page === "EmployeePerformance" && <EmployeePerformance />}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

function OrderEstimate() {
  const [form, setForm] = useState({
    customerName: "",
    contact: "",
    address: "",
    bagSize: "",
    gsm: "",
    quantity: 0,
    extraCharges: 0,
    discount: 0,
    area: serviceAreas[0],
  });

  const mockRate = 12.5; // demo

  const amount = (form.quantity || 0) * mockRate + Number(form.extraCharges || 0);
  const total = amount - Number(form.discount || 0);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Order Estimate
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField
            label="Customer Name"
            fullWidth
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            label="Contact Number"
            fullWidth
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            label="Address / Place"
            fullWidth
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Bag Size</InputLabel>
            <Select
              value={form.bagSize}
              label="Bag Size"
              onChange={(e) => setForm({ ...form, bagSize: e.target.value })}
            >
              <MenuItem value={"Medium"}>Medium</MenuItem>
              <MenuItem value={"Large"}>Large</MenuItem>
              <MenuItem value={"XL"}>XL</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>GSM</InputLabel>
            <Select
              value={form.gsm}
              label="GSM"
              onChange={(e) => setForm({ ...form, gsm: e.target.value })}
            >
              <MenuItem value={60}>60</MenuItem>
              <MenuItem value={80}>80</MenuItem>
              <MenuItem value={120}>120</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            label="Quantity"
            type="number"
            fullWidth
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            label="Rate per Piece (auto)"
            fullWidth
            value={mockRate}
            InputProps={{ readOnly: true }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            label="Extra Charges"
            fullWidth
            type="number"
            value={form.extraCharges}
            onChange={(e) => setForm({ ...form, extraCharges: e.target.value })}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            label="Discount"
            fullWidth
            type="number"
            value={form.discount}
            onChange={(e) => setForm({ ...form, discount: e.target.value })}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Service Area</InputLabel>
            <Select
              value={form.area}
              label="Service Area"
              onChange={(e) => setForm({ ...form, area: e.target.value })}
            >
              {serviceAreas.map((a) => (
                <MenuItem key={a} value={a}>
                  {a}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1">Estimate Summary</Typography>
              <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                <Typography>Amount: ₹{amount.toFixed(2)}</Typography>
                <Typography>Discount: ₹{Number(form.discount || 0).toFixed(2)}</Typography>
                <Typography fontWeight={700}>Total: ₹{total.toFixed(2)}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sx={{ display: "flex", gap: 1 }}>
          <Button variant="contained" startIcon={<SaveIcon />}>Save Estimate</Button>
          <Button variant="outlined" startIcon={<SendIcon />}>Send to WhatsApp</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

function PendingOrders() {
  const columns = [
    { field: "id", headerName: "Order ID", width: 100 },
    { field: "customer", headerName: "Customer", width: 180 },
    { field: "qty", headerName: "Qty", width: 80 },
    { field: "status", headerName: "Status", width: 160 },
    { field: "area", headerName: "Area", width: 120 },
  ];

  const rows = [
    { id: 101, customer: "Ramesh", qty: 120, status: "Cutting", area: "Mandla" },
    { id: 102, customer: "Sita", qty: 50, status: "Printing", area: "Baraghat" },
  ];

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" mb={2}>
        Pending Orders
      </Typography>
      <Box sx={{ height: 360 }}>
        <DataGrid rows={rows} columns={columns} pageSize={5} rowsPerPageOptions={[5]} />
      </Box>

      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle2">Quick Status Update</Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={4}>
            <TextField label="Order ID" fullWidth />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select label="Status" defaultValue={"Cutting"}>
                <MenuItem value={"Cutting"}>Cutting</MenuItem>
                <MenuItem value={"Printing"}>Printing</MenuItem>
                <MenuItem value={"Stitching"}>Stitching</MenuItem>
                <MenuItem value={"Ready"}>Ready</MenuItem>
                <MenuItem value={"Delivered"}>Delivered</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4} sx={{ display: "flex", alignItems: "center" }}>
            <Button variant="contained">Update Status</Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}

function BillingPage() {
  const bills = [
    { id: "B-1001", customer: "Ram", total: 1500, received: 1000, due: 500, date: "2025-11-10" },
    { id: "B-1002", customer: "Shyam", total: 2500, received: 2500, due: 0, date: "2025-11-12" },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Billing / Voucher</Typography>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Bill No</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Total (₹)</TableCell>
            <TableCell>Received (₹)</TableCell>
            <TableCell>Due (₹)</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bills.map((b) => (
            <TableRow key={b.id}>
              <TableCell>{b.id}</TableCell>
              <TableCell>{b.customer}</TableCell>
              <TableCell>{b.total}</TableCell>
              <TableCell>{b.received}</TableCell>
              <TableCell>{b.due}</TableCell>
              <TableCell>{b.date}</TableCell>
              <TableCell>
                <Button size="small">Edit</Button>
                <Button size="small">Print</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

function PayBook() {
  const payments = [
    { id: 1, customer: "Raju", date: "2025-11-10", mode: "Cash", amount: 1000 },
    { id: 2, customer: "Gita", date: "2025-11-11", mode: "UPI", amount: 500 },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Pay Book</Typography>
      <Box sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Mode</TableCell>
              <TableCell>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.customer}</TableCell>
                <TableCell>{p.date}</TableCell>
                <TableCell>{p.mode}</TableCell>
                <TableCell>{p.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
}

function RawMaterial() {
  const [mat, setMat] = useState({ gsm: "", rollWidth: "", rollLength: "", bagSize: "", wasteMargin: 5 });

  // simple auto calculations (placeholders)
  const fabricUsage = mat.rollWidth && mat.rollLength ? (Number(mat.rollWidth) * Number(mat.rollLength)) / 1000 : 0;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Raw Material / Production</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} md={3}>
          <TextField label="GSM" fullWidth value={mat.gsm} onChange={(e) => setMat({ ...mat, gsm: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Roll Width (cm)" fullWidth value={mat.rollWidth} onChange={(e) => setMat({ ...mat, rollWidth: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Roll Length (m)" fullWidth value={mat.rollLength} onChange={(e) => setMat({ ...mat, rollLength: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Bag Size" fullWidth value={mat.bagSize} onChange={(e) => setMat({ ...mat, bagSize: e.target.value })} />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField label="Waste Margin (%)" fullWidth type="number" value={mat.wasteMargin} onChange={(e) => setMat({ ...mat, wasteMargin: e.target.value })} />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField label="Fabric Usage (calc)" fullWidth value={fabricUsage.toFixed(2)} InputProps={{ readOnly: true }} />
        </Grid>

        <Grid item xs={12} md={4} sx={{ display: "flex", alignItems: "center" }}>
          <Button variant="contained">Save Material</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

function Costing() {
  const [cost, setCost] = useState({ fabricPerMeter: 0, printing: 1, stitching: 1.8, labour: 1.1 });
  const perPiece = Number(cost.fabricPerMeter) + Number(cost.printing) + Number(cost.stitching) + Number(cost.labour);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Costing</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} md={3}>
          <TextField label="Fabric Cost per meter" fullWidth type="number" value={cost.fabricPerMeter} onChange={(e) => setCost({ ...cost, fabricPerMeter: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Printing" fullWidth type="number" value={cost.printing} onChange={(e) => setCost({ ...cost, printing: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Stitching" fullWidth type="number" value={cost.stitching} onChange={(e) => setCost({ ...cost, stitching: e.target.value })} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Labour" fullWidth type="number" value={cost.labour} onChange={(e) => setCost({ ...cost, labour: e.target.value })} />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography>Estimated Cost per Piece: ₹{perPiece.toFixed(2)}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Paper>
  );
}

function AdminDashboard() {
  const stats = {
    profit: 45200,
    accountBalance: 120000,
    pendingOrders: 18,
    completedOrders: 250,
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Admin Dashboard</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Profit</Typography>
              <Typography variant="h5">₹{stats.profit}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Account Balance</Typography>
              <Typography variant="h5">₹{stats.accountBalance}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Pending Orders</Typography>
              <Typography variant="h5">{stats.pendingOrders}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2">Completed Orders</Typography>
              <Typography variant="h5">{stats.completedOrders}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1">Recent Notifications</Typography>
            <Box sx={{ mt: 1 }}>
              <Typography>- Order #101 moved to Printing</Typography>
              <Typography>- Payment received from Ramesh (₹1000)</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Paper>
  );
}

function EmployeePerformance() {
  const employees = [
    { id: 1, name: "Amit", orders: 120, collections: 45000, delay: 3, score: 88 },
    { id: 2, name: "Sunita", orders: 90, collections: 30000, delay: 6, score: 75 },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Employee Performance</Typography>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Assigned Orders</TableCell>
            <TableCell>Payment Collection</TableCell>
            <TableCell>Delay Count</TableCell>
            <TableCell>Performance Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((e) => (
            <TableRow key={e.id}>
              <TableCell>{e.name}</TableCell>
              <TableCell>{e.orders}</TableCell>
              <TableCell>₹{e.collections}</TableCell>
              <TableCell>{e.delay}</TableCell>
              <TableCell>{e.score}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
