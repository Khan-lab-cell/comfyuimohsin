CREATE TABLE `generationStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`videoCount` int NOT NULL DEFAULT 0,
	`imageCount` int NOT NULL DEFAULT 0,
	`totalGenerations` int NOT NULL DEFAULT 0,
	`lastGeneratedAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `generationStats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('video','image') NOT NULL,
	`prompt` text NOT NULL,
	`model` varchar(128) NOT NULL,
	`inputType` varchar(128),
	`resultUrl` text,
	`thumbnailUrl` text,
	`status` enum('pending','processing','completed','failed') DEFAULT 'pending',
	`jobId` varchar(256),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userCredits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`credits` int NOT NULL DEFAULT 0,
	`isVerified` int NOT NULL DEFAULT 0,
	`subscriptionPlan` varchar(64) DEFAULT 'free',
	`subscriptionStartDate` timestamp,
	`subscriptionEndDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userCredits_id` PRIMARY KEY(`id`),
	CONSTRAINT `userCredits_userId_unique` UNIQUE(`userId`)
);
