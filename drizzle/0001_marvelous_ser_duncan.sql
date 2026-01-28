CREATE TABLE `kolApplications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` varchar(255) NOT NULL,
	`followers` int,
	`platform` varchar(100),
	`bio` text,
	`formData` text,
	`status` enum('pending','approved','rejected') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `kolApplications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `kolValuations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`kolId` int,
	`followers` int,
	`conversionRate` varchar(50),
	`ltv` int,
	`potentialMonthlyEarnings` int,
	`calculatedAt` timestamp DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `kolValuations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `kols` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`name` varchar(255) NOT NULL,
	`email` varchar(320),
	`followers` int DEFAULT 0,
	`bio` text,
	`avatarUrl` text,
	`isActive` int DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `kols_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `kolValuations` ADD CONSTRAINT `kolValuations_kolId_kols_id_fk` FOREIGN KEY (`kolId`) REFERENCES `kols`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `kols` ADD CONSTRAINT `kols_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;