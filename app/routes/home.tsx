import {
	Button,
	Field,
	Heading,
	HStack,
	Textarea,
	VStack,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import LinkResult from "~/components/link-result.client";
import { toaster } from "~/components/ui/toaster";

import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
	return [
		{ title: "SHAKESHARE" },
		{ name: "description", content: "share your clip with the world" },
	];
}

export default function Home(_: Route.ComponentProps) {
	const [linkId, setLinkId] = useState("");

	const schema = z.object({
		text: z
			.string()
			.min(1, "Text is required")
			.max(10000000, "Text is too long"),
	});

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<z.infer<typeof schema>>({
		resolver: zodResolver(schema),
	});

	const onSubmit = async (data: z.infer<typeof schema>) => {
		mutation.mutate(data);
	};

	const mutation = useMutation({
		mutationFn: async (data: z.infer<typeof schema>) => {
			const response = await fetch("/api/share", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});
			const json = (await response.json()) as {
				id: string;
			};
			return json;
		},
		onSuccess: (data) => {
			setLinkId(data.id);
		},
		onError: () => {
			toaster.success({
				title: "Shared successfully",
				description: "Your text has been shared successfully",
			});
		},
	});

	return (
		<VStack p={4}>
			<HStack my={4}>
				<Heading>SHAKESHARE</Heading>
			</HStack>
			<VStack w="full" maxW="4xl" mx="auto">
				<form
					onSubmit={handleSubmit(onSubmit)}
					style={{
						width: "100%",
					}}
				>
					<VStack gap="4">
						<Field.Root invalid={!!errors.text}>
							<Textarea
								{...register("text")}
								placeholder="Enter your text here"
								autoresize
								resize="none"
								minH="24"
							/>
							<Field.ErrorText>{errors.text?.message}</Field.ErrorText>
						</Field.Root>
						<Button w="full" type="submit" loading={mutation.isPending}>
							SHARE
						</Button>
					</VStack>
				</form>
				{linkId && !mutation.isPending && <LinkResult linkId={linkId} />}
			</VStack>
		</VStack>
	);
}
