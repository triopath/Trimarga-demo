"use client";
import React, { useEffect, useState, useRef } from "react";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Send } from "lucide-react";

import copy from "../copy.json";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const BUSINESS_TYPES = [
	"Restaurants, Cafes & Food",
	"Clinics, Healthcare & Wellness",
	"Salons, Spas & Beauty",
	"Boutiques & Retail Stores",
	"Fitness, Gyms & Studios",
	"Real Estate & Construction",
	"Education & Coaching",
	"Professional & Local Services",
	"Manufacturing & Wholesale",
	"Logistics & Transport",
	"Travel & Hospitality",
	"E-commerce & D2C",
	"Insurance & Finance",
	"Other",
];

const TURNOVER_OPTIONS = [
	"Newly Funded",
	"Startup",
	"1L To 99L  ",
	"1CR To 5CR",
	"5CR To 10CR",
	"10 CR to 50 CR and above",
];

const BUDGET_OPTIONS = [
	"Below ₹25,000",
	"₹25,000 – ₹50,000",
	"₹50,000 – ₹1,00,000",
	"Above ₹1,00,000",
	"Not decided yet",
	"Custom",
];

const START_OPTIONS = [
	"Immediately",
	"Within 7 days",
	"Within 15 days",
	"Within a month",
	"Within 3 months",
	"Just exploring",
];

const CONTACT_MODES = ["Call", "WhatsApp", "Virtual (Google Meet)"];
const DEFAULT_ZONE =
	Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";

const TIME_ZONES = [
	...new Set([
		DEFAULT_ZONE,
		"Asia/Kolkata",
		"UTC",

		...(Intl.supportedValuesOf?.("timeZone") || [
			"Asia/Dubai",
			"Asia/Singapore",
			"Europe/London",
			"America/New_York",
			"America/Los_Angeles",
			"Australia/Sydney",
		]),
	]),
];

const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);

const MINUTES = Array.from({ length: 60 }, (_, index) =>
	String(index).padStart(2, "0"),
);

/* =========================================================
   DATE AND TIME HELPERS
========================================================= */

const DAY_MS = 86400000;

const formatters = new Map();

function getLocalTime(timestamp, timeZone) {
	if (!formatters.has(timeZone)) {
		formatters.set(
			timeZone,
			new Intl.DateTimeFormat("en-GB", {
				timeZone,
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23",
			}),
		);
	}

	const parts = Object.fromEntries(
		formatters
			.get(timeZone)
			.formatToParts(timestamp)
			.map((part) => [part.type, part.value]),
	);

	return Date.UTC(
		Number(parts.year),
		Number(parts.month) - 1,
		Number(parts.day),
		Number(parts.hour),
		Number(parts.minute),
	);
}

/* =========================================================
   AVAILABLE FIVE DAYS INCLUDING TODAY
========================================================= */

function getFiveDays(timeZone, now) {
	const currentDate = new Date(getLocalTime(now, timeZone));

	currentDate.setUTCHours(0, 0, 0, 0);

	return Array.from(
		{ length: 5 },
		(_, index) => currentDate.getTime() + index * DAY_MS,
	);
}

/* =========================================================
   VALIDATE MEETING DATE AND TIME
========================================================= */

function getMeetingTime(timeZone, selectedDay, hour, minute, period) {
	const now = Date.now();

	const allowedDays = getFiveDays(timeZone, now);

	if (!allowedDays.includes(selectedDay)) {
		return null;
	}

	const hour24 = (Number(hour) % 12) + (period === "PM" ? 12 : 0);

	const localTime = selectedDay + (hour24 * 60 + Number(minute)) * 60000;

	const offsets = new Set(
		[-1, 0, 1].map((dayOffset) => {
			const candidate = localTime + dayOffset * DAY_MS;

			return getLocalTime(candidate, timeZone) - candidate;
		}),
	);

	const validTimes = [...offsets]
		.map((offset) => localTime - offset)
		.filter(
			(timestamp) =>
				timestamp > now && getLocalTime(timestamp, timeZone) === localTime,
		)
		.sort((a, b) => a - b);

	return validTimes[0] ?? null;
}

type Service = { slug: string; title: string };
export type Props = { services: Service[]; wa: string };

const requiredMessages: Record<string, string> = {
	name: "Please enter your name",
	phone: "Please enter your mobile number",
	email: "Please enter your email",
	business: "Please enter your company name",
	country: "Please enter your country",
	industry: "Please select your business type",
	turnover: "Please select your turnover",
	budget: "Please select your monthly budget",
	start: "Please select when you would like to start",
	zone: "Please select your time zone",
	mode: "Please select your preferred mode",
	requirements: "Please enter your message",
};

function validate(form: HTMLFormElement, hasServices: boolean) {
	const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
	const errors: Record<string, string> = {};
	for (const [key, message] of Object.entries(requiredMessages)) {
		if (!data[key]?.trim()) errors[key] = message;
	}
	if (
		!errors.phone &&
		(!/^\+?[\d ().-]+$/.test(data.phone.trim()) ||
			!/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))
	)
		errors.phone = "Please enter a valid phone number";
	if (
		!errors.email &&
		(form.elements.namedItem("email") as HTMLInputElement).validity.typeMismatch
	)
		errors.email = "Please enter a valid email address";
	if (!hasServices) errors.services = "Please select at least one service";
	if (data.budget === "Custom" && !data.custom?.trim())
		errors.custom = "Please enter your custom budget";
	const complete =
		data.zone && data.day && data.hour && data.minute && data.period;
	const date = complete
		? getMeetingTime(
				data.zone,
				Number(data.day),
				data.hour,
				data.minute,
				data.period,
			)
		: null;
	if (!date)
		errors.meeting = complete
			? "Choose a future time in your time zone"
			: "Please select a meeting date and time";
	return { data, errors, date };
}

const Validation = React.createContext<Record<string, string>>({});
function FieldError({ name }: { name: string }) {
	const message = React.useContext(Validation)[name];
	return message ? (
		<small
			className="consultErr mt-[5px]"
			style={{
				display: "block",
				color: "#ff6363",
				fontSize: 10,
				fontFamily: "var(--font-inter), Inter, sans-serif",
				lineHeight: 1.4,
				fontWeight: 600,
			}}
		>
			{message}
		</small>
	) : null;
}

function Pick({
	name,
	title,
	options,
	change,
}: {
	name: string;
	title: string;
	options: string[];
	change?: (s: string) => void;
}) {
	const errors = React.useContext(Validation);
	return (
		<div className="consultField">
			<label className="box">
				<span>{title}</span>
				<select
					required
					name={name}
					aria-invalid={!!errors[name]}
					defaultValue=""
					onChange={(e) => change?.(e.target.value)}
				>
					<option value="">Please select</option>
					{options.map((t) => (
						<option key={t}>{t.trim()}</option>
					))}
				</select>
			</label>
			<FieldError name={name} />
		</div>
	);
}
export function ConsultationForm({ services, wa }: Props) {
	const [selected, select] = useState<string[]>([]),
		[status, set] = useState(""),
		[zone, setZone] = useState(""),
		[budget, choose] = useState(""),
		[folds, expand] = useState<string[]>([]);
	const widget = useRef<HTMLDivElement>(null);
	useEffect(() => {
		setZone(DEFAULT_ZONE);
		const slug =
			new URLSearchParams(location.search).get("service") ||
			location.pathname.split("/services/")[1];
		if (slug && services.some((s) => s.slug === slug)) select([slug]);
		if (!siteKey) return;
		const w = window as any;
		let id: string | undefined;
		const init = () => {
			if (widget.current && id === undefined)
				id = w.turnstile.render(widget.current, {
					sitekey: siteKey,
					size: "flexible",
				});
		};
		let js = document.querySelector<HTMLScriptElement>("script[data-captcha]");
		if (!js) {
			js = document.createElement("script");
			js.dataset.captcha = "true";
			js.src =
				"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
			document.head.append(js);
		}
		if (w.turnstile) init();
		else js.addEventListener("load", init);
		return () => {
			js.removeEventListener("load", init);
			if (id !== undefined) w.turnstile?.remove(id);
		};
	}, []);
	const [errors, setErrors] = useState<Record<string, string>>({});
	const formRef = useRef<HTMLFormElement>(null);
	const submitted = useRef(false);
	function refresh() {
		if (submitted.current && formRef.current)
			setErrors(validate(formRef.current, selected.length > 0).errors);
	}
	useEffect(() => {
		refresh();
	}, [selected, budget, zone]);
	async function send(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		submitted.current = true;
		const { data, errors: issues, date } = validate(form, selected.length > 0);
		setErrors(issues);
		set("");
		if (!date || Object.keys(issues).length) {
			requestAnimationFrame(() =>
				form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
			);
			return;
		}
		if (data.budget === "Custom") data.budget = data.custom;
		data.time = data.hour + ":" + data.minute + " " + data.period;
		data.meeting = new Date(date).toISOString();
		if (
			((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)
				?.value === "whatsapp"
		) {
			const message = [
				"Trimarga consultation",
				data.name + " · " + data.business,
				data.phone,
				data.email,
				data.country,
				data.profile,
				services
					.filter((s) => selected.includes(s.slug))
					.map((s) => s.title)
					.join(", "),
				data.industry,
				data.turnover && "Turnover: " + data.turnover,
				data.budget && "Budget: " + data.budget,
				data.start,
				data.mode,
				data.meeting &&
					new Date(Number(data.day)).toISOString().slice(0, 10) +
						" " +
						data.time +
						" " +
						zone,
				data.requirements,
			]
				.filter(Boolean)
				.join("\n");
			window.location.assign(wa + "?text=" + encodeURIComponent(message));
			return;
		}
		set("Sending…");
		try {
			const res = await fetch("/api/enquiry", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...data, services: selected }),
			});
			if (!res.ok || !(await res.json()).ok) throw Error();
			submitted.current = false;
			form.reset();
			select([]);
			choose("");
			expand([]);
			set(copy.success);
		} catch {
			set(copy.error);
		} finally {
			(window as any).turnstile?.reset();
		}
	}
	return (
		<Validation.Provider value={errors}>
			<form
				noValidate
				ref={formRef}
				onChange={refresh}
				className="book grid gap-[6px] bg-none p-1 [container-type:inline-size]"
				onSubmit={send}
			>
				<style>{`
.bookFields > .consultField {min-width:0;align-self:start;padding-block:2px}
.bookFields > .third,
.bookFields > .wide {padding-block:2px}
@container (min-width:540px){.bookFields > .consultField{grid-column:span 3}}
`}</style>
				<div className="bookFields grid gap-x-4 gap-y-[5px]">
					{[
						"Your name",
						"Phone number",
						"Email",
						"Company name",
						"Website link (optional)",
						"Country",
					].map((t, i) => {
						const field = [
							"name",
							"phone",
							"email",
							"business",
							"profile",
							"country",
						][i];
						return (
							<div key={t} className="third min-w-0 self-start">
								<label className="box">
									<span>{t}</span>
									<input
										name={field}
										aria-invalid={!!errors[field]}
										required={i !== 4}
										type={["text", "tel", "email", "text", "text", "text"][i]}
										placeholder={
											["", "+91 98765 43210", "", "", "www.example.com", ""][i]
										}
										autoComplete={
											[
												"name",
												"tel",
												"email",
												"organization",
												"url",
												"country-name",
											][i]
										}
										maxLength={200}
									/>
								</label>
								<FieldError name={field} />
							</div>
						);
					})}
					<Pick
						title="Business type"
						name="industry"
						options={BUSINESS_TYPES}
					/>
					<Pick
						title="Company turnover (₹)"
						name="turnover"
						options={TURNOVER_OPTIONS}
					/>
					<Accordion.Root
						type="single"
						collapsible
						className="servicePick py-[2px]"
						value={folds[0] || ""}
						onValueChange={(v) => expand(v ? [v] : [])}
					>
						<Accordion.Item value="services">
							<Accordion.Header>
								<Accordion.Trigger
									className="box"
									aria-invalid={!!errors.services}
								>
									<span>What services are you looking for?</span>
									{selected.length
										? services
												.filter((s) => selected.includes(s.slug))
												.map((s) => s.title)
												.join(", ")
										: "Please select"}
									<Plus size={17} />
								</Accordion.Trigger>
							</Accordion.Header>
							<Accordion.Content className="bookOptions grid gap-x-4 gap-y-0.5 py-1">
								{services.map((s) => (
									<label className="choice" key={s.slug}>
										<input
											type="checkbox"
											checked={selected.includes(s.slug)}
											onChange={(e) =>
												select(
													e.target.checked
														? [...selected, s.slug]
														: selected.filter((x) => x !== s.slug),
												)
											}
										/>
										{s.title}
									</label>
								))}
							</Accordion.Content>
							<FieldError name="services" />
						</Accordion.Item>
					</Accordion.Root>
					<Pick
						title="Monthly budget (₹)"
						name="budget"
						options={BUDGET_OPTIONS}
						change={choose}
					/>
					<Pick
						title="How soon would you like to start?"
						name="start"
						options={START_OPTIONS}
					/>
					{budget === "Custom" && (
						<div className="wide min-w-0">
							<label className="box wide">
								<span>Custom monthly budget (₹)</span>
								<input
									aria-invalid={!!errors.custom}
									name="custom"
									required
									maxLength={120}
								/>
							</label>
							<FieldError name="custom" />
						</div>
					)}
					<div className="consultField">
						<label className="box">
							<span>Time zone</span>
							<select
								required
								value={zone}
								aria-invalid={!!errors.zone}
								name="zone"
								onChange={(e) => setZone(e.target.value)}
							>
								{zone && TIME_ZONES.map((t) => <option key={t}>{t}</option>)}
							</select>
						</label>
						<FieldError name="zone" />
					</div>
					<Pick title="Preferred mode" name="mode" options={CONTACT_MODES} />
				</div>
				<fieldset
					tabIndex={-1}
					aria-invalid={!!errors.meeting}
					className="appointment border-0 p-1"
				>
					<legend>Preferred date & time for a meeting</legend>
					<div className="slotGrid grid gap-x-4 gap-y-[22px]">
						<div className="dayStrip grid grid-cols-5 gap-1.5" key={zone}>
							{zone &&
								getFiveDays(zone, Date.now()).map((d, i) => {
									const day = new Date(d);
									return (
										<label key={d}>
											<input type="radio" required name="day" value={d} />
											<span>
												{i === 0
													? "Today"
													: day.toLocaleDateString("en-GB", {
															timeZone: "UTC",
															weekday: "short",
														})}
												<strong>{day.getUTCDate()}</strong>
												{day.toLocaleDateString("en-GB", {
													timeZone: "UTC",
													month: "short",
												})}
											</span>
										</label>
									);
								})}
						</div>
						<div className="timeStrip grid grid-cols-3 items-center gap-[7px]">
							{[HOURS, MINUTES, ["AM", "PM"]].map((opts, i) => (
								<select
									key={i}
									required
									aria-label={["Hour", "Minute", "AM/PM"][i]}
									name={["hour", "minute", "period"][i]}
									defaultValue=""
								>
									<option value="">{["Hour", "Minute", "AM/PM"][i]}</option>
									{opts.map((x) => (
										<option key={x}>{x}</option>
									))}
								</select>
							))}
						</div>
					</div>
					<p>
						Choose a future time in your time zone. We’ll confirm availability.
					</p>
					<FieldError name="meeting" />
				</fieldset>
				<div className="wide min-w-0 py-[2px]">
					<label className="box wide">
						<span>Message</span>
						<textarea
							aria-invalid={!!errors.requirements}
							required
							name="requirements"
							placeholder="Tell us a little about your requirements."
							rows={3}
							maxLength={3500}
						/>
					</label>
					<FieldError name="requirements" />
				</div>
				<input hidden name="fax" autoComplete="off" />
				{siteKey && <div ref={widget} />}
				<div role="status">{status}</div>
				<p>
					Your details will open in WhatsApp for review. Send the message to
					contact Trimarga at <b>+91 91214 44844</b>.
				</p>
				<div className="submitRow">
					<button
						className="button"
						value="whatsapp"
						disabled={status === "Sending…"}
					>
						Submit <Send size={17} />
					</button>
					{siteKey && (
						<button
							className="button"
							value="email"
							disabled={status === "Sending…"}
						>
							Send by email
						</button>
					)}
				</div>
			</form>
		</Validation.Provider>
	);
}
