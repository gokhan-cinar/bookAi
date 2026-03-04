"use client";

import React, {useMemo, useRef} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {
    ACCEPTED_IMAGE_TYPES,
    DEFAULT_VOICE,
    voiceCategories,
    voiceOptions,
} from "@/lib/constants";
import {uploadSchema} from "@/.lib/zod";
import {cn} from "@/lib/utils";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import LoadingOverlay from "@/components/LoadingOverlay";

type UploadFormValues = z.infer<typeof uploadSchema>;

const UploadForm = () => {
    const pdfInputRef = useRef<HTMLInputElement | null>(null);
    const coverInputRef = useRef<HTMLInputElement | null>(null);

    const form = useForm<UploadFormValues>({
        resolver: zodResolver(uploadSchema),
        defaultValues: {
            pdfFile: undefined,
            coverImage: undefined,
            title: "",
            author: "",
            voice: DEFAULT_VOICE,
        },
        mode: "onBlur",
    });

    const maleVoices = useMemo(
        () =>
            voiceCategories.male.map((key) => ({
                key,
                ...voiceOptions[key as keyof typeof voiceOptions],
            })),
        [],
    );
    const femaleVoices = useMemo(
        () =>
            voiceCategories.female.map((key) => ({
                key,
                ...voiceOptions[key as keyof typeof voiceOptions],
            })),
        [],
    );

    const pdfFile = form.watch("pdfFile");
    const coverImage = form.watch("coverImage");

    const onSubmit = async (values: UploadFormValues) => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        console.log("Submitting book upload", values);
    };

    return (
        <div className="new-book-wrapper">
            {form.formState.isSubmitting ? <LoadingOverlay/> : null}

            <Form {...form}>
                <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField
                        control={form.control}
                        name="pdfFile"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel className="form-label">PDF file</FormLabel>
                                <FormControl>
                                    <div>
                                        <label
                                            className={cn(
                                                "upload-dropzone border border-dashed border-[var(--border-medium)]",
                                                field.value ? "upload-dropzone-uploaded" : "",
                                            )}
                                            htmlFor="pdf-upload"
                                        >
                                            <div className="upload-dropzone-icon">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M12 16v-8"/>
                                                    <path d="M8 12l4-4 4 4"/>
                                                    <path d="M20 16.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.5"/>
                                                </svg>
                                            </div>
                                            <p className="upload-dropzone-text">Click to upload PDF</p>
                                            <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                                        </label>

                                        <input
                                            ref={(node) => {
                                                pdfInputRef.current = node;
                                                field.ref(node);
                                            }}
                                            id="pdf-upload"
                                            type="file"
                                            accept="application/pdf"
                                            className="hidden"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0];
                                                field.onChange(file);
                                            }}
                                        />

                                        {pdfFile ? (
                                            <div
                                                className="mt-3 flex items-center justify-between rounded-lg bg-white px-4 py-3 shadow-soft-sm">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {pdfFile.name}
                        </span>
                                                <button
                                                    type="button"
                                                    className="upload-dropzone-remove"
                                                    onClick={() => {
                                                        field.onChange(undefined);
                                                        if (pdfInputRef.current) {
                                                            pdfInputRef.current.value = "";
                                                        }
                                                    }}
                                                    aria-label="Remove PDF"
                                                >
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        className="h-4 w-4"
                                                    >
                                                        <path d="M18 6L6 18"/>
                                                        <path d="M6 6l12 12"/>
                                                    </svg>
                                                </button>
                                            </div>
                                        ) : null}
                                    </div>
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="coverImage"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel className="form-label">Cover image</FormLabel>
                                <FormControl>
                                    <div>
                                        <label
                                            className={cn(
                                                "upload-dropzone border border-dashed border-[var(--border-medium)]",
                                                field.value ? "upload-dropzone-uploaded" : "",
                                            )}
                                            htmlFor="cover-upload"
                                        >
                                            <div className="upload-dropzone-icon">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                                    <path d="M3 16l5-5 4 4 5-6 4 4"/>
                                                    <circle cx="9" cy="9" r="2"/>
                                                </svg>
                                            </div>
                                            <p className="upload-dropzone-text">
                                                Click to upload cover image
                                            </p>
                                            <p className="upload-dropzone-hint">
                                                Leave empty to auto-generate from PDF
                                            </p>
                                        </label>

                                        <input
                                            ref={(node) => {
                                                coverInputRef.current = node;
                                                field.ref(node);
                                            }}
                                            id="cover-upload"
                                            type="file"
                                            accept={ACCEPTED_IMAGE_TYPES.join(",")}
                                            className="hidden"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0];
                                                field.onChange(file);
                                            }}
                                        />

                                        {coverImage ? (
                                            <div
                                                className="mt-3 flex items-center justify-between rounded-lg bg-white px-4 py-3 shadow-soft-sm">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {coverImage.name}
                        </span>
                                                <button
                                                    type="button"
                                                    className="upload-dropzone-remove"
                                                    onClick={() => {
                                                        field.onChange(undefined);
                                                        if (coverInputRef.current) {
                                                            coverInputRef.current.value = "";
                                                        }
                                                    }}
                                                    aria-label="Remove cover image"
                                                >
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        className="h-4 w-4"
                                                    >
                                                        <path d="M18 6L6 18"/>
                                                        <path d="M6 6l12 12"/>
                                                    </svg>
                                                </button>
                                            </div>
                                        ) : null}
                                    </div>
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="title"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel className="form-label">Title</FormLabel>
                                <FormControl>
                                    <input
                                        {...field}
                                        className="form-input"
                                        placeholder="ex: Rich Dad Poor Dad"
                                        type="text"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="author"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel className="form-label">Author Name</FormLabel>
                                <FormControl>
                                    <input
                                        {...field}
                                        className="form-input"
                                        placeholder="ex: Robert Kiyosaki"
                                        type="text"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="voice"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel className="form-label">Choose Assistant Voice</FormLabel>
                                <FormControl>
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <p className="text-sm font-semibold text-[var(--text-secondary)]">
                                                Male Voices
                                            </p>
                                            <div className="voice-selector-options">
                                                {maleVoices.map((voice) => (
                                                    <label
                                                        key={voice.key}
                                                        className={cn(
                                                            "voice-selector-option",
                                                            field.value === voice.key
                                                                ? "voice-selector-option-selected"
                                                                : "voice-selector-option-default",
                                                        )}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name={field.name}
                                                            value={voice.key}
                                                            checked={field.value === voice.key}
                                                            onChange={() => field.onChange(voice.key)}
                                                            className="sr-only"
                                                        />
                                                        <div className="text-left">
                                                            <p className="text-base font-semibold text-[var(--text-primary)]">
                                                                {voice.name}
                                                            </p>
                                                            <p className="text-sm text-[var(--text-secondary)]">
                                                                {voice.description}
                                                            </p>
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <p className="text-sm font-semibold text-[var(--text-secondary)]">
                                                Female Voices
                                            </p>
                                            <div className="voice-selector-options">
                                                {femaleVoices.map((voice) => (
                                                    <label
                                                        key={voice.key}
                                                        className={cn(
                                                            "voice-selector-option",
                                                            field.value === voice.key
                                                                ? "voice-selector-option-selected"
                                                                : "voice-selector-option-default",
                                                        )}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name={field.name}
                                                            value={voice.key}
                                                            checked={field.value === voice.key}
                                                            onChange={() => field.onChange(voice.key)}
                                                            className="sr-only"
                                                        />
                                                        <div className="text-left">
                                                            <p className="text-base font-semibold text-[var(--text-primary)]">
                                                                {voice.name}
                                                            </p>
                                                            <p className="text-sm text-[var(--text-secondary)]">
                                                                {voice.description}
                                                            </p>
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />

                    <button className="form-btn" type="submit">
                        Begin Synthesis
                    </button>
                </form>
            </Form>
        </div>
    );
};

export default UploadForm;
