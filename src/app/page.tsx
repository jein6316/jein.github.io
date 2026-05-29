import "@/app/globals.css";
import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-sky-100 text-gray-800 font-sans max-w-5xl mx-auto px-6 pt-10">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-indigo-800 mb-2">
          JIEUN IN
        </h1>
        <p className="text-xl text-gray-600 mb-6">BackeEnd Developer</p>

        <nav className="flex flex-wrap justify-center gap-4 text-base font-medium text-indigo-700">
          {["About", "Experience", "Projects", "Skills", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-indigo-900 transition"
              >
                {item}
              </a>
            )
          )}
        </nav>
      </header>

      {/* About */}
      <section
        id="about"
        className="mb-24 flex flex-col md:flex-row items-center gap-10"
      >
        <div className="w-full md:w-1/3 flex justify-center">
          <Image
            src="/profile.jpg"
            alt="인지은 프로필"
            width={220}
            height={220}
            className="rounded-xl shadow-lg border-2 border-indigo-200"
          />
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="section-title">About</h2>
          <p className="leading-relaxed text-gray-700">
            Java, Spring Boot, JPA 기반 RESTful 백엔드 시스템을 구축하며,
            <br />
            QueryDSL로 효율적인 쿼리를 작성하고, AWS + Docker 환경에서 배포
            경험이 있습니다.
          </p>
          <div className="mt-4 text-sm space-y-1">
            <p>
              <strong className="text-green-700">City:</strong> Seoul, South
              Korea
            </p>
            <p>
              <strong className="text-green-700">Email:</strong>{" "}
              jieun241215@gmail.com
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mb-24">
        <h2 className="section-title">Experience</h2>
        <ul className="space-y-4">
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">
              블루월넛 HMG-PAY(PSP 플랫폼) 유지보수 및 신규 기능 개발
            </p>
            <p className="text-sm text-gray-600">2025/03 ~ 현재 </p>
          </li>
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">
              기아EW보증연장시스템 유지보수 및 신규 기능 개발
            </p>
            <p className="text-sm text-gray-600">2024/08 ~ 2025/02</p>
          </li>
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">롯데이노베이트 ITSM 프로젝트</p>
            <p className="text-sm text-gray-600">2024/02 ~ 2024/06</p>
          </li>
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">에버랜드 통합 멤버십 시스템</p>
            <p className="text-sm text-gray-600">2023/02 ~ 2023/12</p>
          </li>
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">우체국 차세대 종합금융시스템</p>
            <p className="text-sm text-gray-600">2022/02 ~ 2022/12</p>
          </li>
          <li className="bg-white rounded-md p-5 shadow-md border-l-4 border-indigo-300">
            <p className="font-bold">
              노버스메이 근무관리 플랫폼 타임키퍼 개발
            </p>
            <p className="text-sm text-gray-600">2021/01 ~ 2021/11</p>
          </li>
        </ul>
      </section>

      {/* Projects */}
      <section id="projects" className="mb-24">
        <h2 className="section-title">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="project-card border-blue-300 text-blue-800">
            <h3 className="text-lg font-bold">SurveyMate</h3>
            <p className="text-sm text-gray-600">
              설문 생성/응답 백엔드, JWT 인증, MariaDB + JPA
            </p>
          </div>
          <div className="project-card border-pink-300 text-pink-800">
            <h3 className="text-lg font-bold">ArLit</h3>
            <p className="text-sm text-gray-600">
              창작물 검색 플랫폼, Next.js + Spring Boot 기반
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mb-24">
        <h2 className="section-title">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          {[
            "Java / Spring Boot",
            "JPA / QueryDSL",
            "MariaDB / PostgreSQL",
            "JWT / REST API",
            "AWS / Docker",
            "GitHub / GitLab",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-indigo-100 px-3 py-2 rounded shadow text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mb-20">
        <h2 className="section-title">Contact</h2>
        <ul className="text-sm space-y-2">
          <li>
            Email: <span className="text-gray-700">your.email@example.com</span>
          </li>
          <li>
            GitHub:{" "}
            <a
              href="https://github.com/yourname"
              target="_blank"
              className="text-indigo-600 underline"
            >
              github.com/yourname
            </a>
          </li>
          <li>
            Blog:{" "}
            <a
              href="https://yourblog.com"
              target="_blank"
              className="text-indigo-600 underline"
            >
              yourblog.com
            </a>
          </li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="text-xs text-center text-gray-500 border-t pt-6 pb-10">
        &copy; {new Date().getFullYear()} Jieun In. All rights reserved.
      </footer>
    </main>
  );
}
