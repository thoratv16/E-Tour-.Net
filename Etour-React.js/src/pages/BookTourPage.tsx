import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Plus,
  Minus,
  Calendar,
  Users,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  FileText,
  Check,
  ArrowLeft,
  Download,
  AlertCircle,
  Loader2,
  IndianRupee,
  Info,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useAuth } from "@/hooks/useAuth";

// -----------------------
// Types
// -----------------------

type UUID = string;

interface Passenger {
  id: UUID;
  name: string;
  age: number;
  gender: "male" | "female" | "other" | "";
  email: string;
  phone: string;
  roomSharing: RoomType; // single, twin, triple, childWithBed, childWithoutBed
}

interface Category {
  id: number;
  name: string;
}

interface TourPackage {
  packageId: number;
  packageName: string;
  packageInfo: string;
  packageImagePath: string;
  durationDays: number;
  startDate: string | null;
  endDate: string | null;
  category: Category;
  originalPrice?: string;
}

type RoomType =
  | "single"
  | "twin"
  | "triple"
  | "childWithBed"
  | "childWithoutBed";

type CostMaster = {
  twinSharingCost: number;
  singlePersonCost: number;
  extraPersonCost: number;
  childWithBed: number;
  childWithoutBed: number;
};

type AvailableDate = { date: string; multiplier: number };

// -----------------------
// Helpers
// -----------------------

const INR = (n: number | string) => {
  const num = typeof n === "string" ? Number(n) : n;
  if (Number.isNaN(num)) return "₹ --";
  return `₹${num.toLocaleString("en-IN")}`;
};

const formatRoomType = (type: RoomType) => {
  switch (type) {
    case "single":
      return "Single Occupancy";
    case "twin":
      return "Twin Sharing";
    case "triple":
      return "Triple Sharing";
    case "childWithBed":
      return "Child with Bed";
    case "childWithoutBed":
      return "Child without Bed";
    default:
      return "N/A";
  }
};

const todayISO = () => new Date().toISOString().split("T")[0];

// -----------------------
// Component
// -----------------------

const BookTourPage: React.FC = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Remote data
  const [tourData, setTourData] = useState<TourPackage | null>(null);
  const [costDetails, setCostDetails] = useState<CostMaster | null>(null);
  const [availableDates, setAvailableDates] = useState<AvailableDate[]>([]);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [orderNumber, setOrderNumber] = useState("");
  const downloadRef = useRef<HTMLAnchorElement | null>(null);

  // Form state
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [primaryPassenger, setPrimaryPassenger] = useState<Passenger>({
    id: "primary",
    name: "",
    age: 25,
    gender: "",
    email: "",
    phone: "",
    roomSharing: "twin",
  } as Passenger);
  const [address, setAddress] = useState({
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const { isAuthenticated } = useAuth(); // ✅ assuming your hook exposes this

  useEffect(() => {
    // If you store token in localStorage
    const token = localStorage.getItem("authToken");
    if (!isAuthenticated && !token) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  // -----------------------
  // Effects: Fetch Package + Cost Master (dynamic like TourPage)
  // -----------------------
  useEffect(() => {
    const fetchData = async () => {
      if (!tourId) return;
      try {
        setLoading(true);
        setError(null);

        // 1) Fetch package by id (same pattern as TourPage)
        const pkgRes = await fetch(
          `http://localhost:5254/api/packages/${tourId}`
        );
        if (!pkgRes.ok) throw new Error("Failed to load tour package");
        const pkg: TourPackage = await pkgRes.json();
        setTourData(pkg);

        // Build available date list (start/end) with default multiplier 1.0
        const dates: AvailableDate[] = [];
        if (pkg.startDate) {
          dates.push({
            date: new Date(pkg.startDate).toLocaleDateString("en-IN"),
            multiplier: 1.0,
          });
        }
        if (pkg.endDate && pkg.endDate !== pkg.startDate) {
          dates.push({
            date: new Date(pkg.endDate).toLocaleDateString("en-IN"),
            multiplier: 1.0,
          });
        }
        // Ensure we have at least one date (fallback to today)
        if (dates.length === 0) {
          dates.push({
            date: new Date().toLocaleDateString("en-IN"),
            multiplier: 1.0,
          });
        }
        setAvailableDates(dates);
        setSelectedDate(dates[0]?.date ?? "");

        // 2) Fetch cost master for package
        const costRes = await fetch(
          `http://localhost:5254/api/CostMaster/package/${pkg.packageId}`
        );
        if (!costRes.ok)
          throw new Error(`Failed to load pricing (status ${costRes.status})`);
        const cost: CostMaster = await costRes.json();
        setCostDetails(cost);
      } catch (err: any) {
        console.error(err);
        setError(err?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tourId]);

  // -----------------------
  // Handlers
  // -----------------------

  const addPassenger = () => {
    const newPassenger: Passenger = {
      id: crypto.randomUUID(),
      name: "",
      age: 0,
      gender: "",
      email: "",
      phone: "",
      roomSharing: "twin",
    };
    setPassengers((prev) => [...prev, newPassenger]);
  };

  const removePassenger = (id: UUID) => {
    setPassengers((prev) => prev.filter((p) => p.id !== id));
  };

  const updatePassenger = (
    id: UUID,
    field: keyof Passenger,
    value: string | number
  ) => {
    setPassengers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value as any } : p))
    );
  };

  // Dynamic pricing calculation
  const calculatePrice = (age: number, roomType: RoomType = "twin") => {
    if (!costDetails) return 0;
    const dateMultiplier =
      availableDates.find((d) => d.date === selectedDate)?.multiplier || 1.0;

    if (age <= 5) return 0;

    let basePrice = 0;
    if (age <= 12) {
      basePrice =
        roomType === "childWithoutBed"
          ? costDetails.childWithoutBed
          : costDetails.childWithBed;
    } else {
      switch (roomType) {
        case "single":
          basePrice = costDetails.singlePersonCost;
          break;
        case "triple":
          basePrice = costDetails.extraPersonCost * 0.9; // 10% off for triple
          break;
        default:
          basePrice = costDetails.extraPersonCost; // Twin or default
      }
    }
    return Math.round(basePrice * dateMultiplier);
  };

  const primaryPrice = useMemo(
    () => calculatePrice(primaryPassenger.age, primaryPassenger.roomSharing),
    [
      primaryPassenger.age,
      primaryPassenger.roomSharing,
      costDetails,
      selectedDate,
    ]
  );

  const passengersTotal = useMemo(
    () =>
      passengers.reduce(
        (total, p) => total + calculatePrice(p.age, p.roomSharing),
        0
      ),
    [passengers, costDetails, selectedDate]
  );

  const totalPrice = useMemo(
    () => primaryPrice + passengersTotal,
    [primaryPrice, passengersTotal]
  );

  const canProceedFromStep1 = useMemo(() => {
    return (
      !!selectedDate &&
      !!primaryPassenger.name &&
      !!primaryPassenger.email &&
      !!primaryPassenger.phone &&
      primaryPassenger.age > 0 &&
      !!primaryPassenger.roomSharing
    );
  }, [selectedDate, primaryPassenger]);

  const handlePayment = async () => {
    // Here you'd integrate a real payment gateway (Razorpay/Stripe).
    // For now we simulate success:
    const orderNum = `ET${Date.now().toString().slice(-8)}`;
    setOrderNumber(orderNum);
    setStep(4);
    toast({
      title: "Payment Successful!",
      description: `Your booking has been confirmed. Order #${orderNum}`,
    });
  };

  const handleGenerateReceipt = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Etour - Booking Receipt", 14, 20);
    doc.setLineWidth(0.5);
    doc.line(14, 24, 196, 24);

    // Booking Summary Table
    autoTable(doc, {
      startY: 30,
      styles: { fontSize: 11 },
      body: [
        ["Order #", orderNumber],
        ["Tour", tourData?.packageName ?? "-"],
        ["Date", selectedDate],
        ["Duration", `${tourData?.durationDays ?? "-"} Days`],
        ["Passengers", `${passengers.length + 1}`],
      ],
      theme: "grid",
      headStyles: { fillColor: [33, 150, 243], textColor: 255 },
    });

    const afterSummaryY = (doc as any).lastAutoTable.finalY + 10;

    // Passenger Details Table
    const passengerRows = [
      [
        "1",
        primaryPassenger.name || "Primary Passenger",
        primaryPassenger.age,
        formatRoomType(primaryPassenger.roomSharing),
        INR(primaryPrice),
      ],
      ...passengers.map((p, i) => [
        `${i + 2}`,
        p.name || `Passenger ${i + 2}`,
        p.age,
        formatRoomType(p.roomSharing),
        INR(calculatePrice(p.age, p.roomSharing)),
      ]),
    ];

    autoTable(doc, {
      head: [["#", "Name", "Age", "Room Type", "Cost"]],
      body: passengerRows,
      startY: afterSummaryY,
      styles: { fontSize: 10 },
      theme: "striped",
      headStyles: { fillColor: [33, 150, 243], textColor: 255 },
    });

    const afterPassengersY = (doc as any).lastAutoTable.finalY + 5;

    // Total Cost Table
    autoTable(doc, {
      body: [["Total Amount", INR(totalPrice)]],
      startY: afterPassengersY,
      styles: { fontSize: 12, fontStyle: "bold" },
      theme: "grid",
      headStyles: { fillColor: [200, 200, 200], textColor: 0 },
    });

    const footerY = (doc as any).lastAutoTable.finalY + 15;

    // Footer
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Thank you for booking with Etour!", 14, footerY);
    doc.text("For support, contact: support@etour.com", 14, footerY + 5);

    // Save PDF
    doc.save(`Etour_Receipt_${orderNumber || todayISO()}.pdf`);

    toast({
      title: "Receipt Downloaded",
      description: "Your booking receipt has been downloaded as PDF.",
    });
  };

  // -----------------------
  // Render: Loading / Error
  // -----------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-24 flex items-center justify-center">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading booking flow…</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-24 flex items-center justify-center">
          <Card className="p-6 max-w-lg w-full">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 mt-1" />
              <div>
                <h2 className="font-semibold mb-1">Couldn’t load this tour</h2>
                <p className="text-sm text-muted-foreground mb-4">{error}</p>
                <Button asChild variant="outline">
                  <Link to="/home">Back to Home</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  // -----------------------
  // Step 4: Confirmation
  // -----------------------

  if (step === 4) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-green-600 mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground mb-4">
              Thank you for choosing Etour. Your booking has been successfully
              confirmed.
            </p>

            <div className="bg-muted p-4 rounded-lg mb-6 text-left">
              <h3 className="font-semibold mb-2">Booking Details</h3>
              <div className="text-sm space-y-2">
                <p>
                  <strong>Order Number:</strong> {orderNumber}
                </p>
                <p>
                  <strong>Tour:</strong>{" "}
                  {tourData?.packageName || "Selected Tour"}
                </p>
                <p>
                  <strong>Date:</strong> {selectedDate}
                </p>
                <div>
                  <p className="font-semibold">Room Types:</p>
                  <ul className="text-sm list-disc pl-5">
                    <li>
                      {primaryPassenger.name || "Primary Passenger"} —{" "}
                      {formatRoomType(primaryPassenger.roomSharing)}
                    </li>
                    {passengers.map((p, i) => (
                      <li key={p.id}>
                        {p.name || `Passenger ${i + 2}`} —{" "}
                        {formatRoomType(p.roomSharing)}
                      </li>
                    ))}
                  </ul>
                </div>
                <p>
                  <strong>Passengers:</strong> {passengers.length + 1}
                </p>
                <p>
                  <strong>Total Amount:</strong> {INR(totalPrice)}
                </p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={handleGenerateReceipt} variant="outline">
                <Download className="w-4 h-4 mr-1" />
                Download Receipt
              </Button>
              <Button onClick={() => navigate("/home")}>Back to Home</Button>
            </div>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  // -----------------------
  // Steps 1—3
  // -----------------------

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <section className="py-4 bg-muted">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-muted-foreground">
            <Link to="/home" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">&gt;</span>
            <Link to="/sector/domestic" className="hover:text-primary">
              Domestic Tours
            </Link>
            <span className="mx-2">&gt;</span>
            <span>{tourData?.packageName ?? "Book Tour"}</span>
          </nav>
        </div>
      </section>

      {/* Header card */}
      <section className="py-6 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Image */}
            <div className="lg:col-span-2">
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
                <img
                  src={tourData?.packageImagePath || "/api/placeholder/800/500"}
                  alt={tourData?.packageName || "Tour Image"}
                  className="w-full h-full object-cover"
                />
                {tourData?.packageName && (
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {tourData.packageName}
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="bg-card p-6 rounded-lg shadow">
                <h1 className="text-2xl font-bold mb-1">
                  {tourData?.packageName || "Selected Tour"}
                </h1>
                <p className="text-muted-foreground mb-4 line-clamp-4">
                  {tourData?.packageInfo || "—"}
                </p>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {tourData?.durationDays
                        ? `${tourData.durationDays} Days`
                        : "--"}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl font-bold text-primary">
                      {INR(costDetails?.twinSharingCost ?? "--")}
                    </span>
                    {tourData?.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {tourData.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    per person (twin sharing)
                  </span>
                </div>

                <Button
                  className="w-full mt-6"
                  variant="default"
                  onClick={() => setStep(1)}
                >
                  Continue Booking
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[
                { num: 1, title: "Tour Details", active: step >= 1 },
                { num: 2, title: "Passengers", active: step >= 2 },
                { num: 3, title: "Payment", active: step >= 3 },
                { num: 4, title: "Confirmation", active: step >= 4 },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      s.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`ml-2 text-sm ${
                      s.active ? "text-primary" : "text-gray-600"
                    }`}
                  >
                    {s.title}
                  </span>
                  {idx < 3 && <div className="w-16 h-0.5 mx-4 bg-gray-300" />}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Tour Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label>Tour Code</Label>
                    <Input value={tourData?.packageId ?? ""} disabled />
                  </div>
                  <div>
                    <Label>Tour Name</Label>
                    <Input value={tourData?.packageName ?? ""} disabled />
                  </div>
                  <div>
                    <Label>Duration</Label>
                    <Input
                      value={
                        tourData?.durationDays
                          ? `${tourData.durationDays} Days`
                          : ""
                      }
                      disabled
                    />
                  </div>
                  <div>
                    <Label htmlFor="departureDate">Select Departure Date</Label>
                    <Select
                      value={selectedDate}
                      onValueChange={(v) => setSelectedDate(v)}
                    >
                      <SelectTrigger id="departureDate">
                        <SelectValue placeholder="Choose date" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableDates.map((d) => (
                          <SelectItem key={d.date} value={d.date}>
                            {d.date}{" "}
                            {d.multiplier > 1 &&
                              `( +${Math.round((d.multiplier - 1) * 100)}% )`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Primary Passenger Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="pp-name">Full Name *</Label>
                    <Input
                      id="pp-name"
                      value={primaryPassenger.name}
                      onChange={(e) =>
                        setPrimaryPassenger((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Enter full name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pp-age">Age *</Label>
                      <Input
                        id="pp-age"
                        type="number"
                        value={primaryPassenger.age || ""}
                        onChange={(e) =>
                          setPrimaryPassenger((prev) => ({
                            ...prev,
                            age: Math.max(
                              0,
                              parseInt(e.target.value || "0", 10)
                            ),
                          }))
                        }
                        placeholder="Enter age"
                        min={0}
                        max={120}
                      />
                    </div>
                    <div>
                      <Label htmlFor="pp-room">Room Type *</Label>
                      <Select
                        value={primaryPassenger.roomSharing}
                        onValueChange={(value: RoomType) =>
                          setPrimaryPassenger((prev) => ({
                            ...prev,
                            roomSharing: value,
                          }))
                        }
                      >
                        <SelectTrigger id="pp-room">
                          <SelectValue placeholder="Select room type" />
                        </SelectTrigger>
                        <SelectContent>
                          {primaryPassenger.age <= 12 ? (
                            <>
                              <SelectItem value="childWithBed">
                                Child with Bed —{" "}
                                {INR(costDetails?.childWithBed ?? 0)}
                              </SelectItem>
                              <SelectItem value="childWithoutBed">
                                Child without Bed —{" "}
                                {INR(costDetails?.childWithoutBed ?? 0)}
                              </SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="single">
                                Single Occupancy —{" "}
                                {INR(costDetails?.singlePersonCost ?? 0)}
                              </SelectItem>
                              <SelectItem value="twin">
                                Twin Sharing —{" "}
                                {INR(costDetails?.extraPersonCost ?? 0)}
                              </SelectItem>
                              <SelectItem value="triple">
                                Triple Sharing —{" "}
                                {INR(
                                  Math.round(
                                    (costDetails?.extraPersonCost ?? 0) * 0.9
                                  )
                                )}
                              </SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pp-email">Email *</Label>
                      <Input
                        id="pp-email"
                        type="email"
                        value={primaryPassenger.email}
                        onChange={(e) =>
                          setPrimaryPassenger((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="Enter email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pp-phone">Phone *</Label>
                      <Input
                        id="pp-phone"
                        value={primaryPassenger.phone}
                        onChange={(e) =>
                          setPrimaryPassenger((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="Enter phone"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pp-address">Address *</Label>
                      <Input
                        id="pp-address"
                        value={address.addressLine}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            addressLine: e.target.value,
                          }))
                        }
                        placeholder="Enter address"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pp-city">City *</Label>
                      <Input
                        id="pp-city"
                        value={address.city}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        placeholder="City"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pp-state">State *</Label>
                      <Input
                        id="pp-state"
                        value={address.state}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            state: e.target.value,
                          }))
                        }
                        placeholder="State"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pp-pin">Pincode *</Label>
                      <Input
                        id="pp-pin"
                        value={address.pincode}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            pincode: e.target.value,
                          }))
                        }
                        placeholder="Pincode"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Your Price:</strong> {INR(primaryPrice)}{" "}
                      {primaryPassenger.age <= 5 &&
                        "(Free for children under 5)"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Additional Passengers</h2>
                <Button onClick={addPassenger} variant="outline">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Passenger
                </Button>
              </div>

              {passengers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No additional passengers added yet.</p>
                  <p className="text-sm">
                    Click "Add Passenger" to add more travelers.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {passengers.map((p, idx) => (
                    <div key={p.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">Passenger {idx + 2}</h3>
                        <Button
                          onClick={() => removePassenger(p.id)}
                          variant="outline"
                          size="sm"
                        >
                          <Minus className="w-4 h-4 mr-1" />
                          Remove
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Full Name *</Label>
                          <Input
                            value={p.name}
                            onChange={(e) =>
                              updatePassenger(p.id, "name", e.target.value)
                            }
                            placeholder="Enter full name"
                          />
                        </div>
                        <div>
                          <Label>Age *</Label>
                          <Input
                            type="number"
                            value={p.age || ""}
                            onChange={(e) =>
                              updatePassenger(
                                p.id,
                                "age",
                                Math.max(0, parseInt(e.target.value || "0", 10))
                              )
                            }
                            placeholder="Enter age"
                          />
                        </div>
                        <div>
                          <Label>Gender *</Label>
                          <Select
                            value={p.gender}
                            onValueChange={(value) =>
                              updatePassenger(p.id, "gender", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="mt-4">
                        <Label>Room Type *</Label>
                        <Select
                          value={p.roomSharing}
                          onValueChange={(value: RoomType) =>
                            updatePassenger(p.id, "roomSharing", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue
                              placeholder={
                                p.age <= 12
                                  ? "Select child accommodation"
                                  : "Select room sharing type"
                              }
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {p.age <= 12 ? (
                              <>
                                <SelectItem value="childWithBed">
                                  Child with Bed —{" "}
                                  {INR(costDetails?.childWithBed ?? 0)}
                                </SelectItem>
                                <SelectItem value="childWithoutBed">
                                  Child without Bed —{" "}
                                  {INR(costDetails?.childWithoutBed ?? 0)}
                                </SelectItem>
                              </>
                            ) : (
                              <>
                                <SelectItem value="single">
                                  Single Occupancy —{" "}
                                  {INR(costDetails?.singlePersonCost ?? 0)}
                                </SelectItem>
                                <SelectItem value="twin">
                                  Twin Sharing —{" "}
                                  {INR(costDetails?.extraPersonCost ?? 0)}
                                </SelectItem>
                                <SelectItem value="triple">
                                  Triple Sharing —{" "}
                                  {INR(
                                    Math.round(
                                      (costDetails?.extraPersonCost ?? 0) * 0.9
                                    )
                                  )}
                                </SelectItem>
                              </>
                            )}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="mt-4 text-sm text-muted-foreground">
                        Price: {INR(calculatePrice(p.age, p.roomSharing))}{" "}
                        {p.age <= 5 && "(Free for children under 5)"}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Tour:</span>
                    <span className="font-semibold">
                      {tourData?.packageName ?? "--"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Primary Passenger:</span>
                    <span>{primaryPassenger.name || "-"}</span>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-2">Price Breakdown:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Room Type:</span>
                        <span>
                          {formatRoomType(primaryPassenger.roomSharing)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Primary Passenger:</span>
                        <span>{INR(primaryPrice)}</span>
                      </div>
                      {passengers.map((p, idx) => (
                        <div key={p.id} className="flex justify-between">
                          <span>{p.name || `Passenger ${idx + 2}`}:</span>
                          <span>
                            {INR(calculatePrice(p.age, p.roomSharing))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className="text-primary">{INR(totalPrice)}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Payment Gateway</h2>
                <div className="text-center py-8">
                  <CreditCard className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <p className="text-muted-foreground mb-6">
                    You will be redirected to our secure payment gateway to
                    complete your booking.
                  </p>
                  <Button
                    onClick={handlePayment}
                    variant="default"
                    size="lg"
                    className="w-full"
                  >
                    <CreditCard className="w-4 h-4 mr-1" />
                    Pay {INR(totalPrice)}
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <Button
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as any) : s))}
                variant="outline"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
            )}

            {step < 3 && (
              <Button
                onClick={() => setStep((s) => (s + 1) as any)}
                className="ml-auto"
                disabled={step === 1 && !canProceedFromStep1}
              >
                Next Step
              </Button>
            )}

            {step === 2 && passengers.length === 0 && (
              <div className="ml-4 flex items-center text-xs text-muted-foreground gap-2">
                <Info className="w-3 h-3" />
                <span>You can proceed without adding more passengers.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookTourPage;
