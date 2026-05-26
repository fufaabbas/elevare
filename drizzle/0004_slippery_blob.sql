CREATE TABLE `popup_leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` text NOT NULL,
	`telefone` varchar(32) NOT NULL,
	`email` varchar(320) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `popup_leads_id` PRIMARY KEY(`id`)
);
