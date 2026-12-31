"use client";

import {
  ChangeEvent,
  FormEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MapPin,
  Plus,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

/* ---------- Constants: component-er baire, karon egulo kokhono bodlay na ---------- */

const CATEGORIES = [
  "Environment",
  "Donation",
  "Community",
  "Education",
  "Health",
  "Social Service",
  "Animal Welfare",
  "Other",
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB (byte-e hisab)

// Eki className bar bar na likhe ek jaygay rakha
const CARD_CLASS =
  "rounded-2xl border-[#E5E7EB] bg-[#F9FAFB] shadow-sm dark:border-[#374151] dark:bg-[#1F2937]";
const FIELD_CLASS = "h-12 bg-white dark:bg-[#111827]";

/* ---------- Types: form-e ki ki data thakbe ---------- */

type EventForm = {
  title: string;
  category: string;
  description: string;
  date: string;
  image: string | File; // URL hole string, upload korle File
  location: string;
  organizerId: string;
  organizer: string;
  role: string;
  avatar: string;
  maxParticipants: string; // input theke value string hisebe ashe
};

const INITIAL_FORM: EventForm = {
  title: "",
  category: "",
  description: "",
  date: "",
  image: "",
  location: "",
  organizerId: "",
  organizer: "",
  role: "",
  avatar: "",
  maxParticipants: "",
};

/* ---------- Helper functions: state lage na, tai component-er baire ---------- */

// Agamikaler date "YYYY-MM-DD" format-e (date input ei format chay)
function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// useSyncExternalStore-er jonno: subscribe korar kichu nei
const subscribeToNothing = () => () => {};

// File thik thakle "" return kore, na hole error message
function getImageFileError(file: File) {
  if (!file.type.startsWith("image/"))
    return "Please choose a valid image file.";
  if (file.size > MAX_IMAGE_SIZE) return "Image size must be 5 MB or less.";
  return "";
}

// Shudhu http/https link accept kora hobe
function isValidImageUrl(value: string) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false; // URL-i na hole new URL() error dey
  }
}

// Shob validation ek jaygay, jate handleSubmit choto thake
function validateForm(form: EventForm) {
  const title = form.title.trim(); // trim: age-pichoner space bad
  const description = form.description.trim();
  const maxParticipants = Number(form.maxParticipants);

  if (!form.category) return "Please select an event category.";

  if (!title || !description || !form.location.trim()) {
    return "Please complete all required event details.";
  }

  if (title.length < 5 || description.length < 20) {
    return "Title must be at least 5 characters and description at least 20 characters.";
  }

  if (form.image instanceof File) {
    const imageError = getImageFileError(form.image);
    if (imageError) return imageError;
  } else if (form.image.trim() && !isValidImageUrl(form.image.trim())) {
    return "Please enter a valid image URL.";
  }

  if (form.date < getTomorrowDate())
    return "Please select a future event date.";

  if (!Number.isInteger(maxParticipants) || maxParticipants < 1) {
    return "Maximum participants must be at least 1.";
  }

  return ""; // kono error nei
}

// 3ta card-er header ekoi rokom, tai ekta reusable component
function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
          {icon}
        </div>
        <div>
          <CardTitle className="text-xl text-[#111827] dark:text-[#F9FAFB]">
            {title}
          </CardTitle>
          <CardDescription className="mt-1">{description}</CardDescription>
        </div>
      </div>
    </CardHeader>
  );
}

/* ---------- Main component ---------- */

export default function CreateEventPage() {
  /* State: bodlale screen abar render hoy */
  const [form, setForm] = useState<EventForm>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  /* Ref: value dhore rakhe, kintu re-render kore na */
  const submissionStarted = useRef(false); // double submit atkay
  const fileInputRef = useRef<HTMLInputElement>(null); // file input clear korte

  // Server ar browser-er date alada hote pare. Server-e "" diye
  // hydration mismatch error atkano hoy.
  const minDate = useSyncExternalStore(
    subscribeToNothing,
    getTomorrowDate,
    () => "",
  );
  const userRouter = useRouter();

  // Login kora user-er info
  const { data } = authClient.useSession();
  const user = data?.user;

  // Upload kora file-ke preview dekhanor moto text (data URL) banano
  useEffect(() => {
    if (!(form.image instanceof File)) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImagePreview(reader.result);
    };
    reader.readAsDataURL(form.image);

    return () => reader.abort(); // file bodlale ager porha bondho
  }, [form.image]);

  const previewImage = form.image instanceof File ? imagePreview : form.image;

  /* ----- Change handlers ----- */

  // Jekono ekta field update korar common function.
  // ...prev diye baki field-gulo ager motoi rakha hoy.
  const updateField = <K extends keyof EventForm>(
    name: K,
    value: EventForm[K],
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Shob text/date/number input-er jonno EKTAI function.
  // Input-er "name" attribute diye bujhe kon field update hobe.
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    updateField(name as keyof EventForm, value);
  };

  // Select component event dey na, sorasori value dey
  const handleCategoryChange = (value: string | null) => {
    if (value !== null) updateField("category", value);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileError = getImageFileError(file);
    setError(fileError);

    if (fileError) {
      e.target.value = ""; // vul file input theke soriye dao
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    const imgbbApiKey = `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`;

    if (!imgbbApiKey) {
      setError("Image upload API key is missing.");
      return;
    }

    const res = await fetch(imgbbApiKey, {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    const imageUrl = result.data?.url;
    console.log("Image upload result:", imageUrl);

    if (!result.success) {
      setError("Image upload failed. Please try again.");
      return;
    }

    setImagePreview(""); // purono preview muche dao
    updateField("image", imageUrl); // URL thakle seta replace hoye jay
  };

  const handleImageUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateField("image", e.target.value);
    // URL likhle age select kora file clear hobe
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  /* ----- Submit ----- */

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // page reload atkay
    const token = await getTokenFromClient();
    if (submissionStarted.current) return;

    setMessage("");
    const validationError = validateForm(form);
    setError(validationError);
    if (validationError) return;

    submissionStarted.current = true;
    setLoading(true);

    const submittedForm: EventForm = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      image: typeof form.image === "string" ? form.image.trim() : form.image,
      maxParticipants: String(Number(form.maxParticipants)),
      organizerId: user?.id ?? "", // ?? mane: value na thakle ""
      organizer: user?.name ?? "",
      avatar: user?.image ?? "",
    };

    try {
      // server-e data pathano hocche
      const res = await fetch(`${API_BASE_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submittedForm),
      });

      // fetch 400/500 status-e nije theke error dey na, tai check korte hoy
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const result = await res.json();
      console.log("API Response:", result);
      setForm(INITIAL_FORM);
      setImagePreview("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      setMessage("Event created successfully.");
      userRouter.push("/upcoming-events");
      userRouter.refresh(); // notun event list dekhanor jonno page refresh
    } catch (err) {
      // network problem, server error ba vul JSON hole ekhane ashbe
      console.error("Create event error:", err);
      setError("Could not create the event. Please try again.");
    } finally {
      // success ba fail, duitatei cholbe
      setLoading(false);
      submissionStarted.current = false;
    }
  };

  /* ----- UI ----- */

  return (
    <main className="min-h-screen bg-white py-10 dark:bg-[#111827]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-8">
          <Link
            href="/upcoming-events"
            className="mb-5 -ml-3 inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:hover:text-[#22A052]"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to events
          </Link>

          <div>
            <Badge className="mb-3 border-0 bg-emerald-50 text-[#228B45] hover:bg-emerald-50 dark:bg-emerald-950/40 dark:text-[#22A052]">
              <Plus className="mr-1 size-3" />
              Create Event
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-[#F9FAFB] sm:text-4xl">
              Bring Your Community Together
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#6B7280] dark:text-[#9CA3AF]">
              Create an event, invite people, and make a positive impact in your
              community.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* 1. Event information */}
          <Card className={CARD_CLASS}>
            <SectionHeader
              icon={<CalendarDays className="size-5" />}
              title="Event Information"
              description="Add the basic details of your event."
            />
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. Green Earth Tree Plantation"
                  value={form.title}
                  onChange={handleInputChange}
                  required
                  minLength={5}
                  maxLength={100}
                  className={FIELD_CLASS}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Event Category *</Label>
                  <Select
                    value={form.category}
                    onValueChange={handleCategoryChange}
                  >
                    <SelectTrigger className={FIELD_CLASS}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {/* array theke map kore option banano; key React-er lage */}
                      {CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Event Date *</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    min={minDate || undefined}
                    value={form.date}
                    onChange={handleInputChange}
                    required
                    // calendar icon dark mode-e o jate dekha jay
                    className={`${FIELD_CLASS} [&::-webkit-calendar-picker-indicator]:cursor-pointer dark:[&::-webkit-calendar-picker-indicator]:invert`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Event Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your event, its purpose, and how people can participate..."
                  value={form.description}
                  onChange={handleInputChange}
                  required
                  minLength={20}
                  maxLength={1500}
                  rows={5}
                  className="resize-none bg-white leading-7 dark:bg-[#111827]"
                />
                {/* character counter */}
                <p className="text-right text-xs text-muted-foreground">
                  {form.description.length}/1500
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 2. Location & capacity */}
          <Card className={CARD_CLASS}>
            <SectionHeader
              icon={<MapPin className="size-5" />}
              title="Location & Capacity"
              description="Where will your event take place?"
            />
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="location">Event Location *</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. Dhanmondi, Dhaka"
                  value={form.location}
                  onChange={handleInputChange}
                  required
                  className={FIELD_CLASS}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxParticipants">Maximum Participants *</Label>
                <Input
                  id="maxParticipants"
                  name="maxParticipants"
                  type="number"
                  min="1"
                  placeholder="e.g. 100"
                  value={form.maxParticipants}
                  onChange={handleInputChange}
                  required
                  className={FIELD_CLASS}
                />
                <p className="text-xs text-muted-foreground">
                  Maximum number of people who can join.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 3. Cover image: upload othoba URL */}
          <Card className={CARD_CLASS}>
            <SectionHeader
              icon={<ImagePlus className="size-5" />}
              title="Event Cover Image"
              description="Upload an image or provide an image URL."
            />
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="imageFile">Upload Image</Label>
                <Input
                  ref={fileInputRef}
                  id="imageFile"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleFileChange}
                  className={`${FIELD_CLASS} cursor-pointer pt-2`}
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                <span className="text-xs font-medium text-gray-500">OR</span>
                <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  type="url"
                  placeholder="https://example.com/event-image.jpg"
                  value={typeof form.image === "string" ? form.image : ""}
                  onChange={handleImageUrlChange}
                  className={FIELD_CLASS}
                />
              </div>

              {/* && mane: previewImage thakle tobei dekhabe */}
              {previewImage && (
                <div className="relative aspect-16/7 overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-[#374151]">
                  {/* unoptimized: jekono domain/data URL-er chobi dekhate */}
                  <Image
                    src={previewImage}
                    alt="Event preview"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover"
                  />
                  <Badge className="absolute bottom-3 left-3 border-0 bg-black/70 text-white">
                    Image Preview
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Error / success message */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
            >
              {error}
            </div>
          )}

          {message && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400">
              <CheckCircle2 className="size-5 shrink-0" />
              {message}
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/upcoming-events"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-input bg-background px-7 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Cancel
            </Link>

            <Button
              type="submit"
              disabled={loading}
              className="h-12 rounded-xl bg-[#228B45] px-8 font-bold text-white hover:bg-[#176b34] dark:bg-[#22A052] dark:hover:bg-green-600"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Creating Event...
                </>
              ) : (
                <>
                  <Plus className="mr-2 size-4" />
                  Create Event
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
