<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

# resitrade-backend
Enterprise-grade reactive trading platform built with NestJS &amp; Kafka. Showcases Senior-level architecture: Domain-Driven Design (DDD), Hexagonal Architecture, EDA, Fault-Tolerance patterns (CircuitBreaker), BDD testing with Cucumber, and DevSecOps pipelines with Terraform (IaC) and security scanning.


# ResiTrade: Cloud-Native Reactive Trading Platform

**ResiTrade** is an enterprise-grade, high-concurrency microservices platform designed to handle real-time asset trading and balance management. Built with **NestJS (TypeScript)**, **Apache Kafka**, and **Docker**, this project serves as a comprehensive showcase of Senior-level software architecture, demonstrating Domain-Driven Design (DDD), Reactive Programming, Fault-Tolerant Patterns, Behavior-Driven Development (BDD), and DevSecOps pipelines.

---

## 🚀 Key Architectural Pillars & Competencies

### 🧠 1. Domain-Driven Design (DDD) & Hexagonal Architecture
* **Decoupled Core:** Implemented within the `orders-service` using strict Layered/Hexagonal Architecture boundaries (`domain`, `application`, `infrastructure`).
* **Domain Purity:** Business logic is isolated from frameworks and databases using Domain Aggregates, Entities, and Value Objects.
* **GoF Design Patterns:** Utilizing **Strategy** (for dynamic order execution types: Market vs. Limit), **State** (for tracking order lifecycles), and **Builder** (for immutable domain objects).

### ⚡ 2. Reactive & Functional Programming
* **Non-Blocking Streams:** Powered by **RxJS** and NestJS event streams to process massive real-time price feeds and high-concurrency order requests with minimal thread footprint.
* **Reactive Manifesto:** Architected to fulfill the 4 pillars: Responsive, Resilient, Elastic, and Message-Driven.

### 📡 3. Event-Driven Architecture (EDA)
* **Asynchronous Orchestration:** Services communicate asynchronously via **Apache Kafka**. 
* **Event-Sourcing Lifecycle:** When an order is executed by the `orders-service`, a `OrderExecuted` event is published, triggering asynchronous wallet updates in the `portfolio-service` without hard dependencies.

### 🛡️ 4. Resilience & Fault Tolerance
* **Self-Healing Microservices:** Integrated resilience mechanisms using advanced RxJS operators and `@nestjs/terminus` to handle network degradation and third-party API outages.
* **Patterns Applied:** **Circuit Breaker** (prevents cascading failures when external payment/KYC gateways fail), **Fallback** (provides cached or graceful default degradation), **Retry** (with exponential backoff), and **Bulkhead/Rate-Limiting** to isolate resources.

### 🧪 5. Behavior-Driven Development (BDD) & Automated Testing
* **Ubiquitous Language Integration:** Acceptance criteria defined using Gherkin syntax via **Cucumber.js**, bridging the gap between business requirements and technical testing.
* **Load & Chaos Engineering:** Performance tested using **K6** to simulate high-concurrency workloads, combined with simulated infrastructure failure (Chaos Engineering) to validate Circuit Breaker triggers.

### 🔒 6. DevSecOps & Infrastructure as Code (IaC)
* **Consistent Environments:** Infrastructure defined locally using **Docker Compose** (including **LocalStack** to mock AWS services like S3 and Secrets Manager for local-first development) and targeted for AWS using **Terraform**.
* **Security Automation (OWASP Top 10 & CWE):** Secure input validation (mitigating CWE-20 / Injection) combined with a GitHub Actions CI/CD pipeline performing:
    * **SCA (Software Composition Analysis):** Scanning dependencies for known vulnerabilities.
    * **SAST for IaC:** Using **Checkov/Tfsec** to scan Terraform files for security misconfigurations.
    * **Secret Scanning:** Detecting leaked credentials prior to deployment.

---

## 🛠️ Tech Stack

* **Backend:** NestJS, TypeScript, Node.js, RxJS
* **Messaging:** Apache Kafka
* **Databases:** PostgreSQL / MongoDB (TypeORM)
* **Testing:** Cucumber.js, K6, Jest
* **DevSecOps & Cloud:** Docker, LocalStack, Terraform, GitHub Actions, AWS (ECS Fargate, RDS)


## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
