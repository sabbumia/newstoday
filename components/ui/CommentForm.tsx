"use client";

import { Icon } from "./Icon";

export function CommentForm() {
  return (
    <form
      className="contact-form-wrap"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex flex-wrap -mx-[15px]">
        <div className="w-full px-[15px] md:w-1/2">
          <div className="mb-[30px] flex items-center border-2 border-[#dbdfe5]">
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              className="h-[60px] w-full border-0 px-[22px] leading-[60px] outline-none"
            />
            <div className="px-5">
              <Icon name="fa-user" />
            </div>
          </div>
        </div>
        <div className="w-full px-[15px] md:w-1/2">
          <div className="mb-[30px] flex items-center border-2 border-[#dbdfe5]">
            <input
              type="text"
              name="email"
              placeholder="Your Email"
              className="h-[60px] w-full border-0 px-[22px] leading-[60px] outline-none"
            />
            <div className="px-5">
              <Icon name="fa-envelope" />
            </div>
          </div>
        </div>
        <div className="w-full px-[15px]">
          <div className="mb-[30px] flex items-start border-2 border-[#dbdfe5]">
            <textarea
              name="note"
              rows={4}
              placeholder="Write Message"
              className="w-full border-0 px-[22px] py-[18px] outline-none"
            />
            <div className="mt-[18px] px-5">
              <Icon name="fa-pencil" />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="relative h-11 overflow-hidden rounded bg-main px-[17px] text-[15px] leading-[44px] text-white hover:bg-[#283f62]"
            >
              Post Comment
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
