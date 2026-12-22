export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      benches: {
        Row: {
          altitude_m: number | null
          artist: string | null
          colors: string[] | null
          country: string
          created_at: string
          description: string | null
          id: number
          image_url: string | null
          installed_on: string | null
          is_official: boolean
          is_wip: boolean
          lat: number
          lng: number
          location: string
          name: string
          province: string | null
          region: string | null
          slug: string
          source_marker_id: number | null
          source_url: string | null
          updated_at: string
        }
        Insert: {
          altitude_m?: number | null
          artist?: string | null
          colors?: string[] | null
          country?: string
          created_at?: string
          description?: string | null
          id: number
          image_url?: string | null
          installed_on?: string | null
          is_official?: boolean
          is_wip?: boolean
          lat: number
          lng: number
          location: string
          name: string
          province?: string | null
          region?: string | null
          slug: string
          source_marker_id?: number | null
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          altitude_m?: number | null
          artist?: string | null
          colors?: string[] | null
          country?: string
          created_at?: string
          description?: string | null
          id?: number
          image_url?: string | null
          installed_on?: string | null
          is_official?: boolean
          is_wip?: boolean
          lat?: number
          lng?: number
          location?: string
          name?: string
          province?: string | null
          region?: string | null
          slug?: string
          source_marker_id?: number | null
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bench_colors: {
        Row: {
          bench_id: number
          color_hex: string
          color_name: string | null
          sort_order: number
        }
        Insert: {
          bench_id: number
          color_hex: string
          color_name?: string | null
          sort_order?: number
        }
        Update: {
          bench_id?: number
          color_hex?: string
          color_name?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "bench_colors_bench_id_fkey"
            columns: ["bench_id"]
            isOneToOne: false
            referencedRelation: "benches"
            referencedColumns: ["id"]
          },
        ]
      }
      stamp_locations: {
        Row: {
          address: string | null
          bench_id: number
          created_at: string
          email: string | null
          id: string
          location_type: string | null
          name: string
          notes: string | null
          opening_hours: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          bench_id: number
          created_at?: string
          email?: string | null
          id?: string
          location_type?: string | null
          name: string
          notes?: string | null
          opening_hours?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          bench_id?: number
          created_at?: string
          email?: string | null
          id?: string
          location_type?: string | null
          name?: string
          notes?: string | null
          opening_hours?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stamp_locations_bench_id_fkey"
            columns: ["bench_id"]
            isOneToOne: false
            referencedRelation: "benches"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          bench_id: number
          content: string | null
          created_at: string
          id: string
          rating: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          bench_id: number
          content?: string | null
          created_at?: string
          id?: string
          rating?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bench_id?: number
          content?: string | null
          created_at?: string
          id?: string
          rating?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_bench_id_fkey"
            columns: ["bench_id"]
            isOneToOne: false
            referencedRelation: "benches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_posts_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_post_images: {
        Row: {
          created_at: string
          id: string
          image_url: string
          post_id: string
          storage_path: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          post_id: string
          storage_path: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          post_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_post_images_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      google_review_sync: {
        Row: {
          bench_id: number
          fetched_at: string
          place_id: string | null
        }
        Insert: {
          bench_id: number
          fetched_at?: string
          place_id?: string | null
        }
        Update: {
          bench_id?: number
          fetched_at?: string
          place_id?: string | null
        }
        Relationships: []
      }
      google_reviews: {
        Row: {
          author_name: string
          author_photo_url: string | null
          bench_id: number
          content: string | null
          created_at: string
          google_review_name: string | null
          id: string
          published_at: string | null
          rating: number | null
          relative_time: string | null
        }
        Insert: {
          author_name: string
          author_photo_url?: string | null
          bench_id: number
          content?: string | null
          created_at?: string
          google_review_name?: string | null
          id?: string
          published_at?: string | null
          rating?: number | null
          relative_time?: string | null
        }
        Update: {
          author_name?: string
          author_photo_url?: string | null
          bench_id?: number
          content?: string | null
          created_at?: string
          google_review_name?: string | null
          id?: string
          published_at?: string | null
          rating?: number | null
          relative_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "google_reviews_bench_id_fkey"
            columns: ["bench_id"]
            isOneToOne: false
            referencedRelation: "benches"
            referencedColumns: ["id"]
          },
        ]
      }
      visited_benches: {
        Row: {
          bench_id: number
          id: string
          user_id: string
          visited_at: string
        }
        Insert: {
          bench_id: number
          id?: string
          user_id: string
          visited_at?: string
        }
        Update: {
          bench_id?: number
          id?: string
          user_id?: string
          visited_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
