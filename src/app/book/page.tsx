
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, PlaneTakeoff, User, Calendar as CalendarIconLucide, Phone } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const bookingFormSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  destination: z.string().optional(),
  travelDate: z.date().optional(),
  travelers: z.string().optional(),
});

function BookingForm() {
  const searchParams = useSearchParams();
  const packageId = searchParams.get('package') || '';
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof bookingFormSchema>>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      destination: packageId || undefined,
      travelers: '',
    },
  });

  async function onSubmit(data: z.infer<typeof bookingFormSchema>) {
    setIsSubmitting(true);
    try {
      // Convert the date to ISO string for JSON serialization if it exists
      // Convert travelers string to number if it exists
      const submissionData = {
        ...data,
        travelDate: data.travelDate ? data.travelDate.toISOString() : undefined,
        travelers: data.travelers ? parseInt(data.travelers) : undefined,
      };

      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking request');
      }

      toast({
        title: 'Booking Request Submitted!',
        description: "We've received your request and will be in touch shortly to confirm the details.",
      });
      form.reset();
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast({
        title: 'Error',
        description: "Failed to submit booking request. Please try again or contact us directly.",
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-secondary/40 py-8 md:py-24">
      <div className="container mx-auto max-w-2xl px-4">
        <Card>
          <CardHeader className="text-center">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4 mx-auto w-fit">
              <PlaneTakeoff className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl">Book Your Dream Trip</CardTitle>
            <CardDescription>Fill out the form below to start your adventure.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Required Fields */}
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Komal Maurya" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+91 98765 43210" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Optional Fields */}
                <div className="border-t pt-6">
                  <p className="text-sm text-muted-foreground mb-4">Optional details (help us customize your experience)</p>

                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination</FormLabel>
                        <Select onValueChange={(value) => field.onChange(value || undefined)} value={field.value || undefined}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a package" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="kashmir-paradise">Kashmir Paradise</SelectItem>
                            <SelectItem value="goa-beach-bliss">Goa Beach Bliss</SelectItem>
                            <SelectItem value="rajasthan-royal">Rajasthan Royal Tour</SelectItem>
                            <SelectItem value="kerala-backwaters">Kerala Backwaters</SelectItem>
                            <SelectItem value="himachal-adventure">Himachal Adventure</SelectItem>
                            <SelectItem value="golden-triangle">Golden Triangle Tour</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                      <FormField
                      control={form.control}
                      name="travelDate"
                      render={({ field }) => (
                          <FormItem className="flex flex-col">
                          <FormLabel>Travel Date</FormLabel>
                          <Popover>
                              <PopoverTrigger asChild>
                              <FormControl>
                                  <Button
                                  variant={'outline'}
                                  className={cn(
                                      'pl-3 text-left font-normal',
                                      !field.value && 'text-muted-foreground'
                                  )}
                                  >
                                  {field.value ? (
                                      format(field.value, 'PPP')
                                  ) : (
                                      <span>Pick a date</span>
                                  )}
                                  <CalendarIconLucide className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                              </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) => {
                                    const today = new Date();
                                    today.setHours(0, 0, 0, 0);
                                    return date < today || date < new Date('1900-01-01');
                                  }}
                                  initialFocus
                              />
                              </PopoverContent>
                          </Popover>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                      <FormField
                      control={form.control}
                      name="travelers"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Number of Travelers</FormLabel>
                          <FormControl>
                              <Input type="number" min="1" placeholder="1" {...field} value={field.value || ''} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                  </div>
                </div>



                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting} style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
                    {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <BookingForm />
    </React.Suspense>
  )
}
