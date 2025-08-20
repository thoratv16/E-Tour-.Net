import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Calendar,
  Clock,
  IndianRupee,
  Star,
  Utensils,
  Bed,
  Camera,
  FileText,
  AlertTriangle,
  CreditCard,
  Route,
} from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

interface Itinerary {
  day: number;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
}

interface CostDetail {
  category: string;
  price: string;
  discount: string;
}

interface DepartureDate {
  startdate: Date;
  enddate: Date;
}

interface Tour {
  id: number;
  name: string;
  description: string;
  image?: string;
  duration: string;
  rating: number;
  reviews: number;
  price: string;
  originalPrice?: string;
  itinerary: Itinerary[];
  costDetails: CostDetail[];
  departureDates: DepartureDate[];
}

const TourPage = () => {
  const { ctgId, tourId } = useParams<{ ctgId: string; tourId: string }>();
  const [activeTab, setActiveTab] = useState("itinerary");
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5254/api/${ctgId}/${tourId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Tour not found");
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("No itinerary data found");
        }

        const firstItem = data[0];
        const pkg = firstItem.package;

        const mappedTour: Tour = {
          id: pkg.packageId,
          name: pkg.packageName,
          description: pkg.packageInfo,
          image: pkg.packageImagePath,
          duration: `${pkg.durationDays} Days`,
          originalPrice: pkg.originalPrice,
          rating: 4.5,
          reviews: 20,
          price: "₹ --",
          itinerary: data.map((it: any) => ({
            day: it.dayNo,
            title: it.detailHeader,
            description: it.dayDetail,
            meals: "Breakfast, Lunch , Dinner",
            accommodation: "5 Star hotel",
          })),
          costDetails: [],
          departureDates: [
            {
              startdate: new Date(pkg.startDate),
              enddate: new Date(pkg.endDate),
            },
          ],
        };

        setTour(mappedTour);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [tourId]);

  useEffect(() => {
    if (!tour?.id) return;

    fetch(`http://localhost:5254/api/CostMaster/package/${tour.id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((costData) => {
        const mappedCostDetails = [
          {
            category: "Twin Sharing",
            price: `₹${costData.twinSharingCost}`,
            discount: "0%",
          },
          {
            category: "Single Person",
            price: `₹${costData.singlePersonCost}`,
            discount: "0%",
          },
          {
            category: "Extra Person",
            price: `₹${costData.extraPersonCost}`,
            discount: "0%",
          },
          {
            category: "Child With Bed",
            price: `₹${costData.childWithBed}`,
            discount: "0%",
          },
          {
            category: "Child Without Bed",
            price: `₹${costData.childWithoutBed}`,
            discount: "0%",
          },
        ];

        setTour((prevTour) =>
          prevTour
            ? {
                ...prevTour,
                price: `₹${costData.twinSharingCost}`,
                costDetails: mappedCostDetails,
              }
            : prevTour
        );
      })
      .catch((err) => {
        console.error("Error fetching cost details:", err);
      });
  }, [tour?.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Loading tour details...</p>
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-red-500">Error fetching tour. Please try again.</p>
      </div>
    );
  }

  const leftPanelLinks = [
    { name: "Itinerary", icon: Route, tab: "itinerary" },
    { name: "Cost", icon: IndianRupee, tab: "cost" },
    { name: "Dates", icon: Calendar, tab: "dates" },
    { name: "Stay & Meals", icon: Utensils, tab: "stay" },
    { name: "Do's & Don'ts", icon: AlertTriangle, tab: "guidelines" },
    { name: "Photos", icon: Camera, tab: "photos" },
    { name: "Terms", icon: FileText, tab: "terms" },
    { name: "Book Tour", icon: CreditCard, tab: "book", special: true },
  ];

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
            <span>{tour.name}</span>
          </nav>
        </div>
      </section>

      {/* Tour Header */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Image */}
          <div className="lg:col-span-2">
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
              <img
                src={tour.image || heroBanner}
                alt={tour.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                {tour.name}
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="bg-card p-6 rounded-lg shadow">
              <h1 className="text-2xl font-bold mb-2">{tour.name}</h1>
              <p className="text-muted-foreground mb-4">{tour.description}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>
                    {tour.rating} ({tour.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl font-bold text-primary">
                    {tour.price}
                  </span>
                  {tour.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {tour.costDetails[0]?.price}
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  per person (twin sharing)
                </span>
              </div>

              <Button className="w-full mt-6" asChild>
                <Link to={`/book/${tour.id}`}>
                  <CreditCard className="w-4 h-4 mr-1" />
                  Book Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Content */}
      <section className="py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Panel */}
          <div className="lg:col-span-1">
            <Card className="p-4 sticky top-24">
              <h3 className="font-semibold mb-4">Tour Information</h3>
              <nav className="space-y-2">
                {leftPanelLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.tab}
                      onClick={() => setActiveTab(link.tab)}
                      className={`flex w-full items-center gap-2 px-3 py-2 text-sm rounded-lg transition-all ${
                        activeTab === link.tab
                          ? "bg-primary text-primary-foreground"
                          : link.special
                          ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.name}
                    </button>
                  );
                })}
              </nav>
            </Card>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              {/* Itinerary */}
              <TabsContent value="itinerary">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">
                    Detailed Itinerary
                  </h2>
                  <div className="space-y-6">
                    {tour.itinerary?.length > 0 ? (
                      tour.itinerary.map((day, index) => (
                        <div
                          key={index}
                          className="border-l-2 border-primary pl-6 relative"
                        >
                          <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />
                          <div className="bg-muted p-4 rounded-lg">
                            <h3 className="font-semibold text-lg mb-2">
                              Day {day.day}: {day.title}
                            </h3>
                            <p className="text-muted-foreground mb-3">
                              {day.description}
                            </p>
                            <div className="flex gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Utensils className="w-4 h-4" />
                                <span>{day.meals}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Bed className="w-4 h-4" />
                                <span>{day.accommodation}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground">
                        Itinerary not available.
                      </p>
                    )}
                  </div>
                </Card>
              </TabsContent>

              {/* Cost */}
              <TabsContent value="cost">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Cost Details</h2>
                  {tour.costDetails?.length > 0 ? (
                    tour.costDetails.map((cost, index) => (
                      <div
                        key={index}
                        className="flex justify-between p-4 mb-3 bg-muted rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold">{cost.category}</h3>
                          {cost.discount && cost.discount !== "0%" && (
                            <p className="text-sm text-green-600">
                              {cost.discount} discount
                            </p>
                          )}
                        </div>
                        <div className="text-xl font-bold text-primary">
                          {cost.price}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground">
                      No cost details available.
                    </p>
                  )}
                </Card>
              </TabsContent>

              {/* Dates */}
              <TabsContent value="dates">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Departure Dates</h2>
                  {tour.departureDates?.length > 0 ? (
                    tour.departureDates.map((date, index) => (
                      <div
                        key={index}
                        className="flex justify-between p-4 bg-muted rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold">Start Date</h3>
                          <p className="text-sm text-blue-600">
                            {date.startdate.toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <h3 className="font-semibold">End Date</h3>
                          <p className="text-sm text-red-600">
                            {date.enddate.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground">
                      No departure dates available.
                    </p>
                  )}
                </Card>
              </TabsContent>

              {/* Stay & Meals */}
              <TabsContent value="stay">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Stay & Meals</h2>
                  <p className="mb-4 text-muted-foreground">
                    We ensure your comfort and taste throughout your trip. All
                    stays and meals follow our standard guidelines:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="flex items-center gap-2 text-xl font-semibold mb-2">
                        <Bed className="w-5 h-5" /> Accommodation
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Premium hotels or resorts (minimum 3-star)</li>
                        <li>Clean, comfortable rooms with private bathrooms</li>
                        <li>Daily housekeeping and 24/7 front desk</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 text-xl font-semibold mb-2">
                        <Utensils className="w-5 h-5" /> Meals
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Daily breakfast, lunch, and dinner</li>
                        <li>Mix of local and continental cuisines</li>
                        <li>Vegetarian & special dietary options available</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Do's & Don'ts */}
              <TabsContent value="guidelines">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Do's & Don'ts</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">✅ Do's</h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>
                          Carry valid ID and travel documents at all times
                        </li>
                        <li>Respect local culture and traditions</li>
                        <li>Stay hydrated and wear comfortable clothing</li>
                        <li>Follow the tour guide’s instructions</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">❌ Don'ts</h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Do not litter; keep the environment clean</li>
                        <li>Avoid risky or unauthorized activities</li>
                        <li>Do not consume prohibited substances</li>
                        <li>Don’t disturb local wildlife</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Terms */}
              <TabsContent value="terms">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">
                    Terms & Conditions
                  </h2>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>All bookings are subject to availability.</li>
                    <li>Full payment must be made before the tour begins.</li>
                    <li>Cancellation charges apply as per policy.</li>
                    <li>Company is not responsible for personal belongings.</li>
                    <li>
                      Itinerary may be subject to change due to weather or other
                      conditions.
                    </li>
                  </ul>
                </Card>
                <TabsContent value="book">
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Book This Tour</h2>
                    <p className="mb-4 text-muted-foreground">
                      Fill out the form below to confirm your booking for{" "}
                      {tour.name}.
                    </p>
                    <form className="grid gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="border rounded-lg p-2"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="border rounded-lg p-2"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className="border rounded-lg p-2"
                      />
                      <input
                        type="number"
                        placeholder="Number of Travellers"
                        className="border rounded-lg p-2"
                      />
                      <Button type="submit" className="mt-4">
                        <CreditCard className="w-4 h-4 mr-1" /> Confirm Booking
                      </Button>
                    </form>
                  </Card>
                </TabsContent>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TourPage;
