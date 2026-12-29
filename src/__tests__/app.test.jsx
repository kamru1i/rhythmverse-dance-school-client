import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import StarRating from "../components/StarRating/StarRating";
import Footer from "../Pages/Shared/Footer";
import ReceiptModal from "../components/ReceiptModal/ReceiptModal";
import CertificateModal from "../components/CertificateModal/CertificateModal";
import ClassesCard from "../components/ClassesCard/ClassesCard";
import TopInstructor from "../Pages/Home/TopInstructor";
import RecentNews from "../Pages/Home/RecentNews";
import { AuthContext } from "../provider/AuthProvider";
import { API_BASE_URL } from "../config/api";

vi.mock("../firebase/firebase.config", () => ({
  default: {},
  auth: { currentUser: null },
  storage: {},
}));

vi.mock("../hooks/useAxiosSecure", () => ({
  default: () => [
    {
      get: vi.fn().mockResolvedValue({ data: [] }),
      post: vi.fn().mockResolvedValue({ data: { insertedId: "sel123" } }),
      delete: vi.fn().mockResolvedValue({ data: { deletedCount: 1 } }),
    },
  ],
}));

vi.mock("../hooks/useAdmin", () => ({
  default: () => [false, false],
}));

vi.mock("../hooks/useInstructor", () => ({
  default: () => [false, false],
}));

function renderWithProviders(ui, authValue = { user: null, loading: false }) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <AuthContext.Provider value={authValue}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>{ui}</MemoryRouter>
      </QueryClientProvider>
    </AuthContext.Provider>
  );
}

describe("RhythmVerse Client UI", () => {
  it("exports a valid API_BASE_URL without trailing slash", () => {
    expect(API_BASE_URL).toMatch(/^https?:\/\//);
    expect(API_BASE_URL.endsWith("/")).toBe(false);
  });

  it("renders StarRating label and handles interactive clicks", () => {
    const onChange = vi.fn();
    render(
      <StarRating
        rating={4}
        count={12}
        showLabel
        interactive
        onChange={onChange}
      />
    );
    expect(screen.getByText("4.0 (12)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Rate 5 stars/i }));
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it("renders Footer with current year, brand links, and OpenAPI link", () => {
    renderWithProviders(<Footer />);
    const year = String(new Date().getFullYear());
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /All Dance Classes/i })).toHaveAttribute(
      "href",
      "/classes"
    );
    expect(screen.getByRole("link", { name: /OpenAPI Docs/i })).toBeInTheDocument();
  });

  it("renders ClassesCard with seat count and disables Select when class is full", () => {
    const fullClass = {
      _id: "6482ed4f2fc2edca6a92daa4",
      title: "Ballet Mastery",
      image: "https://example.com/ballet.jpg",
      instructor: { name: "Henry Danton", email: "henry@example.com" },
      seats: 20,
      students: 20,
      price: 450,
      details: "Classical ballet mastery workshop for dedicated dancers.",
      category: "Ballet",
      level: "Advanced",
      duration: "12 Weeks",
      avgRating: 4.8,
      reviewCount: 6,
    };

    renderWithProviders(<ClassesCard singleClass={fullClass} />);
    expect(screen.getByText("Ballet Mastery")).toBeInTheDocument();
    expect(screen.getByText("$450")).toBeInTheDocument();
    expect(screen.getByText("20 / 20 seats filled")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Full" })).toBeDisabled();
  });

  it("renders ReceiptModal with invoice details", () => {
    const payment = {
      _id: "pay1",
      transactionId: "pi_test_99887766",
      name: "Contemporary Dance",
      email: "student@example.com",
      price: 299,
      date: "December 29, 2026",
      paymentMethod: "demo",
    };
    render(<ReceiptModal payment={payment} isOpen onClose={vi.fn()} />);
    expect(screen.getByText("Payment Receipt")).toBeInTheDocument();
    expect(screen.getByText("Contemporary Dance")).toBeInTheDocument();
    expect(screen.getAllByText("$299.00").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Demo Sandbox/i)).toBeInTheDocument();
  });

  it("renders CertificateModal with student and course details", () => {
    const enrollment = {
      _id: "enr1",
      name: "Latin Dance",
      email: "aria@example.com",
      date: "December 29, 2026",
      transactionId: "pi_cert_123456",
    };
    render(
      <CertificateModal
        enrollment={enrollment}
        studentName="Aria Demo Student"
        isOpen
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText("Certificate of Enrollment")).toBeInTheDocument();
    expect(screen.getByText("Aria Demo Student")).toBeInTheDocument();
    expect(screen.getByText("Latin Dance")).toBeInTheDocument();
  });

  it("renders TopInstructor portrait and pill badge without card-side figure stretching", () => {
    const topClasses = [
      {
        details: "Traditional cultural dance masterclass.",
        students: 65,
        category: "Folk & Cultural",
        instructor: {
          name: "Mansiya V. P.",
          email: "mansiyavp@gmail.com",
          image: "/images/instructors/mansiya-vp.webp",
        },
      },
    ];
    renderWithProviders(<TopInstructor classes={topClasses} />);
    expect(screen.getByAltText("Mansiya V. P.")).toBeInTheDocument();
    expect(screen.getByText("Instructor of the Year")).toBeInTheDocument();
    expect(screen.getByText("65+")).toBeInTheDocument();
  });

  it("renders RecentNews with 4 articles", () => {
    renderWithProviders(<RecentNews />);
    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(
      screen.getByText(/Street & Hip-Hop Grooves/i)
    ).toBeInTheDocument();
  });
});
