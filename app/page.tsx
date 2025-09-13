"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Droplets, Leaf, Shield, Star, TrendingUp, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function LandingPage() {
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState("")
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    farmLocation: "",
    farmSize: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleOrderClick = (packageType: string) => {
    console.log("[v0] Order button clicked for:", packageType)
    setSelectedPackage(packageType)
    setShowOrderModal(true)
    setFormData({ customerName: "", phone: "", farmLocation: "", farmSize: "" })
    setSubmitError("")
    setSubmitSuccess(false)
    console.log("[v0] Modal should be showing:", true)
  }

  const closeModal = () => {
    console.log("[v0] Closing modal")
    setShowOrderModal(false)
    setSelectedPackage("")
    setFormData({ customerName: "", phone: "", farmLocation: "", farmSize: "" })
    setSubmitError("")
    setSubmitSuccess(false)
    setIsSubmitting(false)
  }

  const handleSubmitOrder = async () => {
    console.log("[v0] Starting order submission process")
    console.log("[v0] Form data:", formData)
    console.log("[v0] Selected package:", selectedPackage)

    setIsSubmitting(true)
    setSubmitError("")

    try {
      console.log("[v0] Making API request to /api/orders")
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: formData.customerName,
          phone: formData.phone,
          farmLocation: formData.farmLocation,
          farmSize: formData.farmSize,
          packageType: selectedPackage,
        }),
      })

      console.log("[v0] API response status:", response.status)
      console.log("[v0] API response ok:", response.ok)

      const result = await response.json()
      console.log("[v0] API response data:", result)

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit order")
      }

      setSubmitSuccess(true)
      console.log("[v0] Order saved successfully:", result.orderId)

      setTimeout(() => {
        closeModal()
      }, 2000)
    } catch (error) {
      console.error("[v0] Order submission error:", error)
      setSubmitError(error instanceof Error ? error.message : "Failed to submit order")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isFormValid = formData.customerName && formData.phone && formData.farmLocation && formData.farmSize

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="font-space-grotesk text-xl font-bold text-green-800">AJOBEST</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#products" className="text-sm font-medium hover:text-green-600 transition-colors">
              Products
            </Link>
            <Link href="#benefits" className="text-sm font-medium hover:text-green-600 transition-colors">
              Benefits
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:text-green-600 transition-colors">
              Testimonials
            </Link>
            <Link href="/investors" className="text-sm font-medium hover:text-green-600 transition-colors">
              Investors
            </Link>
            <Link href="/pay" className="text-sm font-medium hover:text-green-600 transition-colors">
              Store
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:inline-flex">
              Distributor Login
            </Button>
            <button
              onClick={() => handleOrderClick("General")}
              style={{
                backgroundColor: "#16a34a",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "8px 16px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
                transition: "background-color 0.2s ease-in-out",
                opacity: "1",
                backgroundImage: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#15803d"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#16a34a"
              }}
            >
              Order Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-6 bg-green-100 text-green-800">
                🌱 Premium Agricultural Solutions
              </Badge>
              <h1 className="font-space-grotesk text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl text-balance">
                Boost Your
                <span className="text-green-600"> Crop Yield</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted-foreground font-dm-sans leading-relaxed">
                Premium liquid fertilizers designed to maximize your rice harvest. Our scientifically formulated
                nutrients ensure healthier plants, stronger roots, and significantly higher yields.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-lg px-8 text-white"
                  onClick={() => handleOrderClick("Shop")}
                >
                  Shop Fertilizers
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 bg-transparent border-green-600 text-green-600 hover:bg-green-50"
                >
                  View Results
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Free delivery on orders over RM800 • Expert consultation included
              </p>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ac957c6a-003c-47fb-a7e2-81612c2cb650-ZP1nTwHn8Y2rSIqEg2NuNdcydEtIDc.jpeg"
                  alt="AJOBEST fertilizer being used in lush rice fields"
                  width={600}
                  height={400}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-green-50/50">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-space-grotesk text-3xl font-bold md:text-4xl text-balance text-green-800">
              Our Premium Fertilizer Range
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-dm-sans">
              Scientifically formulated liquid fertilizers for maximum crop nutrition
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Droplets className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-space-grotesk text-green-800">Liquid Formula</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-dm-sans">
                  Fast-absorbing liquid nutrients that reach plant roots quickly for immediate results.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Leaf className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-space-grotesk text-green-800">Organic Blend</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-dm-sans">
                  Natural organic compounds that improve soil health and promote sustainable farming.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-space-grotesk text-green-800">Crop Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-dm-sans">
                  Enhanced plant immunity against diseases and pests while strengthening root systems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-space-grotesk text-green-800">Higher Yields</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-dm-sans">
                  Proven to increase rice yields by up to 35% compared to traditional fertilizers.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="mt-20">
            <h3 className="font-space-grotesk text-2xl font-bold text-center mb-12 text-green-800">
              See Our Products in Action
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-05%20at%2020.45.26-2dUzKLmphuu6EOKYnXViR0VPmUy0ba.jpeg"
                    alt="AJOBEST liquid fertilizer bottles"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <h4 className="font-semibold text-green-800 mb-2">Premium Liquid Fertilizers</h4>
                <p className="text-sm text-muted-foreground">High-concentration nutrient formula</p>
              </div>

              <div className="text-center">
                <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c23e5472-cb65-460c-932b-7c2401d2cecc-Cy6lYK7r1dEPSV4v6RA5ExlRLKRf3N.jpeg"
                    alt="Fertilizer application in rice field"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <h4 className="font-semibold text-green-800 mb-2">Field Application</h4>
                <p className="text-sm text-muted-foreground">Easy application in rice paddies</p>
              </div>

              <div className="text-center">
                <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/73baea22-85c5-4b54-8532-3dcc1e0471bd-XrRvAwxrTlDZrmlsDRznQQLHtnIajf.jpeg"
                    alt="Professional spraying equipment with AJOBEST fertilizers"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <h4 className="font-semibold text-green-800 mb-2">Professional Equipment</h4>
                <p className="text-sm text-muted-foreground">Compatible with standard sprayers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-space-grotesk text-3xl font-bold md:text-4xl text-balance text-green-800">
              Trusted by thousands of farmers
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-dm-sans">
              See what our customers have to say about AJOBEST fertilizers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-green-500 text-green-500" />
                  ))}
                </div>
                <blockquote className="text-lg font-dm-sans mb-4">
                  "AJOBEST fertilizers increased my rice yield by 40%. My crops are healthier and more resistant to
                  diseases."
                </blockquote>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-green-600">RK</span>
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold">Rajesh Kumar</p>
                    <p className="text-sm text-muted-foreground">Rice Farmer, Punjab</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-green-500 text-green-500" />
                  ))}
                </div>
                <blockquote className="text-lg font-dm-sans mb-4">
                  "The liquid formula is so easy to apply. I've been using AJOBEST for 3 seasons with excellent
                  results."
                </blockquote>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-green-600">MS</span>
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold">Mohan Singh</p>
                    <p className="text-sm text-muted-foreground">Agricultural Cooperative, Haryana</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-green-500 text-green-500" />
                  ))}
                </div>
                <blockquote className="text-lg font-dm-sans mb-4">
                  "Quality fertilizer at affordable prices. AJOBEST has helped me achieve consistent high yields year
                  after year."
                </blockquote>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-green-600">AP</span>
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold">Arjun Patel</p>
                    <p className="text-sm text-muted-foreground">Farm Owner, Gujarat</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-green-50/50">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-space-grotesk text-3xl font-bold md:text-4xl text-balance text-green-800">
              Choose Your Package
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-dm-sans">Flexible options for farms of all sizes</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <Card className="border-0 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="font-space-grotesk text-green-800">Small Farm</CardTitle>
                <CardDescription className="font-dm-sans">Perfect for 1-5 acres</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-green-800">RM350</span>
                  <span className="text-muted-foreground">/season</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-dm-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    10 liters liquid fertilizer
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Application guide included
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Phone support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Free delivery
                  </li>
                </ul>
                <Button
                  className="w-full mt-6 bg-transparent border-green-600 text-green-600 hover:bg-green-50"
                  variant="outline"
                  onClick={() => handleOrderClick("Small Farm")}
                >
                  Order Now
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-600 shadow-lg relative bg-white">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-green-600 text-white">Most Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-space-grotesk text-green-800">Medium Farm</CardTitle>
                <CardDescription className="font-dm-sans">For 5-20 acres</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-green-800">RM1,200</span>
                  <span className="text-muted-foreground">/season</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-dm-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    40 liters liquid fertilizer
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Soil testing kit
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Expert consultation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Priority support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Bulk discount
                  </li>
                </ul>
                <Button
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleOrderClick("Medium Farm")}
                >
                  Order Now
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-space-grotesk text-green-800">Large Farm</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-dm-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Bulk quantities available
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Custom formulations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    On-site consultation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Dedicated support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Volume discounts
                  </li>
                </ul>
                <Button
                  className="w-full mt-6 bg-transparent border-green-600 text-green-600 hover:bg-green-50"
                  variant="outline"
                  onClick={() => handleOrderClick("Large Farm")}
                >
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-space-grotesk text-3xl font-bold md:text-4xl text-white text-balance">
              Ready to boost your harvest?
            </h2>
            <p className="mt-4 text-lg text-green-100 font-dm-sans">
              Join thousands of farmers already using AJOBEST fertilizers for better yields.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 bg-white text-green-600 hover:bg-green-50"
                onClick={() => handleOrderClick("Fertilizers")}
              >
                Order Fertilizers
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 border-white text-white hover:bg-white/10 bg-transparent"
              >
                Get Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-green-50/50">
        <div className="container px-4 md:px-6 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600">
                  <Leaf className="h-5 w-5 text-white" />
                </div>
                <span className="font-space-grotesk text-xl font-bold text-green-800">AJOBEST</span>
              </div>
              <p className="text-sm text-muted-foreground font-dm-sans">
                Premium liquid fertilizers for healthier crops and higher yields. Trusted by farmers across India.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-800">Products</h3>
              <ul className="space-y-2 text-sm text-muted-foreground font-dm-sans">
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Liquid Fertilizers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Organic Blends
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Soil Conditioners
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Application Guide
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-800">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground font-dm-sans">
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Farmer Resources
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Consultation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Distributors
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-800">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground font-dm-sans">
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    About AJOBEST
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Quality Assurance
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-green-600 transition-colors">
                    News
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground font-dm-sans">© 2024 AJOBEST. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <span className="sr-only">WhatsApp</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <span className="sr-only">YouTube</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93-.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Order Modal */}
      {showOrderModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal()
            }
          }}
        >
          <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
            <button 
              type="button"
              onClick={closeModal} 
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-xl font-bold text-green-800 mb-4">Order {selectedPackage} Package</h3>
            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-green-800 mb-2">Order Submitted Successfully!</h4>
                <p className="text-gray-600">Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Full Name</label>
                    <input
                      type="text"
                      value={formData.customerName}
                      onChange={(e) => handleInputChange("customerName", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Enter your full name"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Enter your phone number"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Farm Location</label>
                    <input
                      type="text"
                      value={formData.farmLocation}
                      onChange={(e) => handleInputChange("farmLocation", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Enter your farm location"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Farm Size (acres)</label>
                    <input
                      type="text"
                      value={formData.farmSize}
                      onChange={(e) => handleInputChange("farmSize", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Enter farm size (e.g., 5 acres)"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {submitError && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">{submitError}</p>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    onClick={handleSubmitOrder}
                    disabled={!isFormValid || isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Order"}
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                    onClick={closeModal}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
