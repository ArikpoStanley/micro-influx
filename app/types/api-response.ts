// for defining all the expected types that we'll be using in out application based on api response
import { UserType } from "@/stores/userTypeSlice";

export type BaseEntity = {
  id: string;
  createdAt: number;
  updatedAt: number;
};

export type Entity<T> = {
  [K in keyof T]: T[K];
} & BaseEntity;

// every other entity can be defined as follows
// TODO: this is a sample influencer entity, api response would help determine the exact keys and expected values
export type Influencer = Entity<{
  firstName: string;
  lastName: string;
  influencerCategory: string;
  country: string;
  bio: string;
  profile: string;
  userType: UserType;
}>;
