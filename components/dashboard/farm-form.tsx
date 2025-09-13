"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save, X, MapPin, Tractor } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface FarmProfile {
  id?: string
  user_id?: string
  farm_name: string
  farm_location: string
  farm_size_acres: number
  farm_type: string
  soil_type: string | null
  irrigation_method: string | null
  established_year: number | null
  annual_production_tons: number | null
  created_at?: string
  updated_at?: string
}

interface FarmFormProps {
  farm?: FarmProfile
  userId: string
  onSave: (farm: FarmProfile) => void
  onCancel: () => void
}

export function FarmForm({ farm, userId, onSave, onCancel }: FarmFormProps) {
  const [formData, setFormData] = useState<FarmProfile>({
    farm_name: farm?.farm_name || "",
    farm_location: farm?.farm_location || "",
    farm_size_acres: farm?.farm_size_acres || 0,
    farm_type: farm?.farm_type || "rice",
    soil_type: farm?.soil_type || "",
    irrigation_method: farm?.irrigation_method || "",
    established_year: farm?.established_year || new Date().getFullYear(),
    annual_production_tons: farm?.annual_production_tons || 0,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const supabase = createClient()

  const farmTypes = [
    { value: "rice", label: "Rice" },
    { value: "wheat", label: "Wheat" },
    { value: "corn", label: "Corn" },
    { value: "vegetable", label: "Vegetable" },
    { value: "mixed", label: "Mixed Crops" },
    { value: "other", label: "Other" }
  ]

  const soilTypes = [
    { value: "clay", label: "Clay" },
    { value: "loam", label: "Loam" },
    { value: "sandy", label: "Sandy" },
    { value: "silty", label: "Silty" },
    { value: "peaty", label: "Peaty" },
    { value: "chalky", label: "Chalky" }
  ]

  const irrigationMethods = [
    { value: "flood", label: "Flood Irrigation" },
    { value: "drip", label: "Drip Irrigation" },
    { value: "sprinkler", label: "Sprinkler System" },
    { value: "furrow", label: "Furrow Irrigation" },
    { value: "rain_fed", label: "Rain Fed" },
    { value: "other", label: "Other" }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      if (farm?.id) {
        // Update existing farm
        const { data, error: updateError } = await supabase
          .from('farm_profiles')
          .update({
            ...formData,
            updated_at: new Date().toISOString()
          })
          .eq('id', farm.id)
          .select()
          .single()

        if (updateError) throw updateError
        onSave(data)
      } else {
        // Create new farm
        const { data, error: insertError } = await supabase
          .from('farm_profiles')
          .insert({
            ...formData,
            user_id: userId
          })
          .select()
          .single()

        if (insertError) throw insertError
        onSave(data)
      }

    } catch (error) {
      console.error('Error saving farm:', error)
      setError(error instanceof Error ? error.message : 'Failed to save farm')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof FarmProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const isFormValid = formData.farm_name && formData.farm_location && formData.farm_size_acres > 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Tractor className="h-5 w-5" />
          {farm ? 'Edit Farm' : 'Add New Farm'}
        </CardTitle>
        <CardDescription>
          {farm ? 'Update your farm information' : 'Register a new farm property'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="farm_name">Farm Name *</Label>
                <Input
                  id="farm_name"
                  value={formData.farm_name}
                  onChange={(e) => handleInputChange("farm_name", e.target.value)}
                  placeholder="Green Valley Rice Farm"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="farm_location">Location *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="farm_location"
                    value={formData.farm_location}
                    onChange={(e) => handleInputChange("farm_location", e.target.value)}
                    placeholder="City, State, Country"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="farm_size_acres">Farm Size (Acres) *</Label>
                <Input
                  id="farm_size_acres"
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={formData.farm_size_acres || ""}
                  onChange={(e) => handleInputChange("farm_size_acres", parseFloat(e.target.value) || 0)}
                  placeholder="5.0"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="farm_type">Primary Crop Type</Label>
                <Select
                  value={formData.farm_type}
                  onValueChange={(value) => handleInputChange("farm_type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop type" />
                  </SelectTrigger>
                  <SelectContent>
                    {farmTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Agricultural Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Agricultural Details</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="soil_type">Soil Type</Label>
                <Select
                  value={formData.soil_type || ""}
                  onValueChange={(value) => handleInputChange("soil_type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    {soilTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="irrigation_method">Irrigation Method</Label>
                <Select
                  value={formData.irrigation_method || ""}
                  onValueChange={(value) => handleInputChange("irrigation_method", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select irrigation method" />
                  </SelectTrigger>
                  <SelectContent>
                    {irrigationMethods.map((method) => (
                      <SelectItem key={method.value} value={method.value}>
                        {method.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="established_year">Established Year</Label>
                <Input
                  id="established_year"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={formData.established_year || ""}
                  onChange={(e) => handleInputChange("established_year", parseInt(e.target.value) || null)}
                  placeholder="2020"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="annual_production_tons">Annual Production (Tons)</Label>
                <Input
                  id="annual_production_tons"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.annual_production_tons || ""}
                  onChange={(e) => handleInputChange("annual_production_tons", parseFloat(e.target.value) || null)}
                  placeholder="25.5"
                />
                <p className="text-xs text-muted-foreground">
                  Average annual production in tons
                </p>
              </div>
            </div>
          </div>

          {/* Farm Size Recommendations */}
          {formData.farm_size_acres > 0 && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Recommended Package</h4>
              <div className="flex items-center gap-2">
                <Badge 
                  variant="secondary" 
                  className="bg-green-100 text-green-800"
                >
                  {formData.farm_size_acres <= 5 ? "Small Farm Package" :
                   formData.farm_size_acres <= 20 ? "Medium Farm Package" : "Large Farm Package"}
                </Badge>
                <span className="text-sm text-green-700">
                  Perfect for {formData.farm_size_acres} acres
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-6 border-t">
            <Button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Saving..." : farm ? "Update Farm" : "Add Farm"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}